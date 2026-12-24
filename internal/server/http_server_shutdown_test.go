package server

import (
	"context"
	"errors"
	"io"
	"net"
	"net/http"
	"testing"
	"time"
)

type slowRequestResult struct {
	body string
	err  error
}

func startSlowServer(t *testing.T) (*http.Server, string, chan struct{}, <-chan slowRequestResult) {
	t.Helper()

	started := make(chan struct{})
	release := make(chan struct{})
	srv := &http.Server{
		Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			close(started)
			<-release
			_, _ = io.WriteString(w, "done")
		}),
	}

	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("failed to listen: %v", err)
	}
	go func() { _ = srv.Serve(listener) }()
	t.Cleanup(func() { _ = srv.Close() })

	url := "http://" + listener.Addr().String()
	result := make(chan slowRequestResult, 1)
	go func() {
		client := &http.Client{Timeout: 10 * time.Second}
		resp, err := client.Get(url)
		if err != nil {
			result <- slowRequestResult{err: err}
			return
		}
		defer resp.Body.Close()
		body, err := io.ReadAll(resp.Body)
		result <- slowRequestResult{body: string(body), err: err}
	}()

	select {
	case <-started:
	case <-time.After(5 * time.Second):
		t.Fatal("request did not reach the handler")
	}
	return srv, url, release, result
}

func TestShutdownServerWaitsForInFlightRequest(t *testing.T) {
	srv, url, release, result := startSlowServer(t)

	shutdown := make(chan error, 1)
	go func() { shutdown <- shutdownServer(srv, 5*time.Second) }()

	select {
	case err := <-shutdown:
		t.Fatalf("shutdown returned before the request finished: %v", err)
	case <-time.After(200 * time.Millisecond):
	}

	client := &http.Client{Timeout: time.Second, Transport: &http.Transport{}}
	if resp, err := client.Get(url); err == nil {
		resp.Body.Close()
		t.Fatal("expected new requests to be refused while draining")
	}

	close(release)

	if err := <-shutdown; err != nil {
		t.Fatalf("expected a clean shutdown, got %v", err)
	}
	if got := <-result; got.err != nil || got.body != "done" {
		t.Fatalf("expected the in-flight request to complete, got %+v", got)
	}
}

func TestShutdownServerStopsWaitingAfterTimeout(t *testing.T) {
	srv, _, release, _ := startSlowServer(t)
	defer close(release)

	err := shutdownServer(srv, 100*time.Millisecond)
	if !errors.Is(err, context.DeadlineExceeded) {
		t.Fatalf("expected deadline exceeded, got %v", err)
	}
}
