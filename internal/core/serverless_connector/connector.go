package serverless

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"

	"github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities"
	routinepkg "github.com/langgenius/dify-plugin-daemon/pkg/routine"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/http_requests"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/log"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/parser"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/routine"
	"github.com/langgenius/dify-plugin-daemon/pkg/utils/stream"
)

type ServerlessFunction struct {
	FunctionName string `json:"function_name" validate:"required"`
	FunctionDRN  string `json:"function_drn" validate:"required"`
	FunctionURL  string `json:"function_url" validate:"required"`
}

// Ping the serverless connector, return error if failed
func Ping() error {
	return PingWithContext(log.EnsureTrace(context.Background()))
}

// PingWithContext pings the serverless connector with trace context
func PingWithContext(ctx context.Context) error {
	url, err := url.JoinPath(baseurl.String(), "/ping")
	if err != nil {
		return err
	}
	response, err := http_requests.PostAndParse[string](
		client,
		url,
		http_requests.HttpContext(ctx),
		http_requests.HttpHeader(map[string]string{
			"Authorization": SERVERLESS_CONNECTOR_API_KEY,
		}),
	)
	if err != nil {
		return err
	}

	if response == nil || *response != "pong" {
		return fmt.Errorf("unexpected response from serverless connector: %s", *response)
	}

	return nil
}

var (
	ErrFunctionNotFound = errors.New("no function found")
)

// Fetch the function from serverless connector, return error if failed
func FetchFunction(ctx context.Context, manifest plugin_entities.PluginDeclaration, checksum string) (*ServerlessFunction, error) {
	filename := getFunctionFilename(manifest, checksum)

	instances, err := fetchRunnerInstances(ctx, filename)
	if err != nil {
		log.WarnContext(ctx, "Serverless runner lookup failed", "filename", filename, "error", err)
		return nil, err
	}
	if len(instances) == 0 {
		return nil, ErrFunctionNotFound
	}
	instance := instances[0]
	if instance.Name == "" || instance.Endpoint == "" {
		return nil, errors.New("serverless runtime is incomplete")
	}
	return &ServerlessFunction{
		FunctionName: instance.Name,
		FunctionDRN:  instance.ResourceName,
		FunctionURL:  instance.Endpoint,
	}, nil
}

func fetchRunnerInstances(ctx context.Context, filename string) ([]RunnerInstance, error) {
	url, err := url.JoinPath(baseurl.String(), "/v1/runner/instances")
	if err != nil {
		return nil, err
	}
	ctx, cancel := context.WithTimeout(ctx, time.Minute)
	defer cancel()
	resp, err := http_requests.Request(client, url, http.MethodGet,
		http_requests.HttpContext(ctx),
		http_requests.HttpHeader(map[string]string{"Authorization": SERVERLESS_CONNECTOR_API_KEY}),
		http_requests.HttpParams(map[string]string{"filename": filename}),
	)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		body, err := io.ReadAll(io.LimitReader(resp.Body, 4096))
		if err != nil {
			return nil, fmt.Errorf("runner lookup HTTP %d: reading error response: %w", resp.StatusCode, err)
		}
		return nil, fmt.Errorf("runner lookup HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(body)))
	}

	var response RunnerInstances
	if err := json.NewDecoder(resp.Body).Decode(&response); err != nil {
		return nil, fmt.Errorf("invalid runner lookup response: %w", err)
	}
	if response.Error != "" {
		return nil, fmt.Errorf("runner lookup failed: %s", response.Error)
	}
	// Older connectors explicitly return null for an empty list.
	if response.Items == nil {
		return nil, errors.New("runner lookup response is missing Items")
	}
	var instances []RunnerInstance
	if err := json.Unmarshal(response.Items, &instances); err != nil {
		return nil, fmt.Errorf("invalid runner lookup Items: %w", err)
	}
	return instances, nil
}

type LaunchFunctionEvent string

const (
	Error       LaunchFunctionEvent = "error"
	Info        LaunchFunctionEvent = "info"
	Function    LaunchFunctionEvent = "function"
	FunctionUrl LaunchFunctionEvent = "function_url"
	Done        LaunchFunctionEvent = "done"
)

type LaunchFunctionResponse struct {
	Event   LaunchFunctionEvent `json:"event"`
	Message string              `json:"message"`
}

// Setup the function from serverless connector, it will receive the context as the input
// and build it a docker image, then run it on serverless platform like AWS Lambda
// it returns a event stream, the caller should consider it as a async operation
func SetupFunction(
	ctx context.Context,
	pluginUniqueIdentifier plugin_entities.PluginUniqueIdentifier,
	manifest plugin_entities.PluginDeclaration,
	checksum string,
	content io.Reader,
	timeout int, // in seconds
) (*stream.Stream[LaunchFunctionResponse], error) {
	url, err := url.JoinPath(baseurl.String(), "/v1/launch")
	if err != nil {
		return nil, err
	}

	metadata, err := json.Marshal(map[string]string{
		"plugin_unique_identifier": pluginUniqueIdentifier.String(),
	})
	if err != nil {
		return nil, err
	}

	// join a filename
	serverless_connector_response, err := http_requests.PostAndParseStream[LaunchFunctionResponseChunk](
		client,
		url,
		http_requests.HttpContext(ctx),
		http_requests.HttpHeader(map[string]string{
			"Authorization": SERVERLESS_CONNECTOR_API_KEY,
		}),
		http_requests.HttpReadTimeout(int64(timeout)*1000),
		http_requests.HttpWriteTimeout(int64(timeout)*1000),
		http_requests.HttpPayloadMultipart(
			map[string]string{
				"verified": func() string {
					if manifest.Verified {
						return "true"
					}
					return "false"
				}(),
				"metadata": string(metadata),
			},
			map[string]http_requests.HttpPayloadMultipartFile{
				"context": {
					Filename: getFunctionFilename(manifest, checksum),
					Reader:   content,
				},
			},
		),
	)
	if err != nil {
		return nil, err
	}

	response := stream.NewStream[LaunchFunctionResponse](10)

	routine.Submit(routinepkg.Labels{
		routinepkg.RoutineLabelKeyModule: "serverless_connector",
		routinepkg.RoutineLabelKeyMethod: "SetupFunction",
	}, func() {
		defer response.Close()
		if err := serverless_connector_response.Process(func(chunk LaunchFunctionResponseChunk) {
			if chunk.State == LAUNCH_STATE_FAILED {
				response.Write(LaunchFunctionResponse{
					Event:   Error,
					Message: chunk.Message,
				})
				return
			}

			switch chunk.Stage {
			case LAUNCH_STAGE_START, LAUNCH_STAGE_BUILD:
				response.Write(LaunchFunctionResponse{
					Event:   Info,
					Message: "Building plugin...",
				})
			case LAUNCH_STAGE_RUN:
				if chunk.State == LAUNCH_STATE_SUCCESS {
					data, err := parser.ParserCommaSeparatedValues[LaunchFunctionFinalStageMessage]([]byte(chunk.Message))
					if err != nil {
						response.Write(LaunchFunctionResponse{
							Event:   Error,
							Message: err.Error(),
						})
						return
					}

					response.Write(LaunchFunctionResponse{
						Event:   Function,
						Message: data.Name,
					})
					response.Write(LaunchFunctionResponse{
						Event:   FunctionUrl,
						Message: data.Endpoint,
					})
				} else {
					response.Write(LaunchFunctionResponse{
						Event:   Info,
						Message: "Launching plugin...",
					})
				}
			case LAUNCH_STAGE_END:
				response.Write(LaunchFunctionResponse{
					Event:   Done,
					Message: "Plugin launched",
				})
			}
		}); err != nil {
			response.Write(LaunchFunctionResponse{
				Event:   Error,
				Message: err.Error(),
			})
		}
	})

	return response, nil
}
