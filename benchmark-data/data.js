window.BENCHMARK_DATA = {
  "lastUpdate": 1798082625264,
  "repoUrl": "https://github.com/langgenius/dify-plugin-daemon",
  "entries": {
    "Go Benchmark": [
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a92f1d9ddc8b3d3dcd2c902b6bc045ae1a6373d",
          "message": "chore: remove useless benchmarks (#217)\n\n* chore: remove useless benchmarks\n\n* fix: remove tests",
          "timestamp": "2025-04-16T21:30:35+08:00",
          "tree_id": "5de622fc8f231d1406b2a2fc87ada640285650ec",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7a92f1d9ddc8b3d3dcd2c902b6bc045ae1a6373d"
        },
        "date": 1744810310104,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.71,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "29869750 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.71,
            "unit": "ns/op",
            "extra": "29869750 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "29869750 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "29869750 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73a4d93a627ad2617af1e0d5a27330fc2a9638b9",
          "message": "benchmark/local-runtime (#219)\n\n* benchmark/local-runtime\n\n* test\n\n* fix\n\n* fix: add uv\n\n* fix: uv path\n\n* fix: get uv\n\n* done",
          "timestamp": "2025-04-17T00:03:28+08:00",
          "tree_id": "e01d4a2181c6e575829bd1a3e1b2eda8257df697",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/73a4d93a627ad2617af1e0d5a27330fc2a9638b9"
        },
        "date": 1744819612212,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.1,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "992299392 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.1,
            "unit": "ns/op",
            "extra": "992299392 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "992299392 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "992299392 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ecfe13a5453e6b1bfd123cccf971b36180ffe767",
          "message": "Enhance benchmark test: disable logging for local OpenAI LLM invocation (#220)",
          "timestamp": "2025-04-17T00:11:51+08:00",
          "tree_id": "b1e483e40a3b7999ef63ebc75decfbe357c74b01",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ecfe13a5453e6b1bfd123cccf971b36180ffe767"
        },
        "date": 1744820118176,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142330820,
            "unit": "ns/op\t 1593803 B/op\t   28317 allocs/op",
            "extra": "244 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142330820,
            "unit": "ns/op",
            "extra": "244 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593803,
            "unit": "B/op",
            "extra": "244 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "244 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.99,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "957398096 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.99,
            "unit": "ns/op",
            "extra": "957398096 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "957398096 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "957398096 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c5cda9cbbf892894a1f87455ccf00b1d98b5500e",
          "message": "enhance(local runtime): patches prompt messages and replace json loads with pydantic (#222)\n\n- Introduced two new patch files: `0.1.1.llm.py.patch` and `0.1.1.request_reader.py.patch` to enhance the plugin's functionality.\n- Updated the `environment_python.go` file to reference the new patches and apply them conditionally based on the plugin SDK version.\n- Improved the handling of LLM usage and request reading in the plugin environment.",
          "timestamp": "2025-04-17T16:07:54+08:00",
          "tree_id": "e3d777c2d7d6f80eedeb0a811a337aed00f8546a",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c5cda9cbbf892894a1f87455ccf00b1d98b5500e"
        },
        "date": 1744877477702,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139370703,
            "unit": "ns/op\t 1593381 B/op\t   28316 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139370703,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593381,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.08,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "987237850 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.08,
            "unit": "ns/op",
            "extra": "987237850 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "987237850 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "987237850 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "liang.bowen.123@qq.com",
            "name": "Bowen Liang",
            "username": "bowenliang123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae806d03f6936f45db76bf6d0165f7cbfd4877df",
          "message": "doc: update cli tool installation guidance in README.md (#227)",
          "timestamp": "2025-04-20T17:40:45+08:00",
          "tree_id": "380e119ecab8bdb178adfb9b7dfa1b92047654d7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ae806d03f6936f45db76bf6d0165f7cbfd4877df"
        },
        "date": 1745142250116,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138853888,
            "unit": "ns/op\t 1593435 B/op\t   28316 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138853888,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593435,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.3,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "972339002 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.3,
            "unit": "ns/op",
            "extra": "972339002 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "972339002 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "972339002 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "liang.bowen.123@qq.com",
            "name": "Bowen Liang",
            "username": "bowenliang123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef676bee4737bbb88e12347f477047da531b56e4",
          "message": "chore: align go version in GHA to 1.23 (#225)",
          "timestamp": "2025-04-20T17:43:05+08:00",
          "tree_id": "7d6b8704df63175df8065d05c39861f07eb6b559",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ef676bee4737bbb88e12347f477047da531b56e4"
        },
        "date": 1745142391344,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141527092,
            "unit": "ns/op\t 1593484 B/op\t   28316 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141527092,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593484,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.16,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "959219251 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.16,
            "unit": "ns/op",
            "extra": "959219251 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "959219251 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "959219251 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "liang.bowen.123@qq.com",
            "name": "Bowen Liang",
            "username": "bowenliang123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d918e0292dcb8d12559e9d141f6edf326f8af76b",
          "message": "chore: modernize GHA versions (#226)",
          "timestamp": "2025-04-20T17:43:38+08:00",
          "tree_id": "87fc15a89d2f6f866577792dad054a7701d51b62",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d918e0292dcb8d12559e9d141f6edf326f8af76b"
        },
        "date": 1745142415077,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138716091,
            "unit": "ns/op\t 1593762 B/op\t   28317 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138716091,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593762,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.22,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "974120535 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.22,
            "unit": "ns/op",
            "extra": "974120535 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "974120535 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "974120535 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "distinct": true,
          "id": "102e54258be479f630d0173ef5c259bd45a280be",
          "message": "refactor",
          "timestamp": "2025-04-21T23:02:45+08:00",
          "tree_id": "b6c77fa92afb8c1d9f9108ffd58819f0193e9def",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/102e54258be479f630d0173ef5c259bd45a280be"
        },
        "date": 1745248312888,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.25,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "994294190 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.25,
            "unit": "ns/op",
            "extra": "994294190 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "994294190 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "994294190 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "distinct": true,
          "id": "d811426f64b8396575543a7cef1aa9bcc0ec35e9",
          "message": "feat: auto scale",
          "timestamp": "2025-04-21T22:56:05+08:00",
          "tree_id": "4a8f35994d815583c0f7c27a7b5058aacf6c417b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d811426f64b8396575543a7cef1aa9bcc0ec35e9"
        },
        "date": 1745248566409,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.26,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "982894938 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.26,
            "unit": "ns/op",
            "extra": "982894938 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "982894938 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "982894938 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45784494+lcandy2@users.noreply.github.com",
            "name": "cirtron",
            "username": "lcandy2"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2a11dd6001b0f2862201cb9296560bc0db7c596",
          "message": "chore: update macos gitignore (#228)",
          "timestamp": "2025-04-22T13:22:00+08:00",
          "tree_id": "83108ce5cc71c27157afb90db6558f5b8d047813",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/e2a11dd6001b0f2862201cb9296560bc0db7c596"
        },
        "date": 1745299477122,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142969262,
            "unit": "ns/op\t 1593269 B/op\t   28316 allocs/op",
            "extra": "244 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142969262,
            "unit": "ns/op",
            "extra": "244 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593269,
            "unit": "B/op",
            "extra": "244 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "244 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.35,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "987819278 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.35,
            "unit": "ns/op",
            "extra": "987819278 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "987819278 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "987819278 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "distinct": true,
          "id": "63279c70c1a2e02926c1f6fe48900b65d46a7f50",
          "message": "refactor",
          "timestamp": "2025-04-22T14:21:30+08:00",
          "tree_id": "428b46e19a339e83af8a9b18ad707cfc0c1ef11c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/63279c70c1a2e02926c1f6fe48900b65d46a7f50"
        },
        "date": 1745303402172,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.55,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "976079280 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.55,
            "unit": "ns/op",
            "extra": "976079280 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "976079280 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "976079280 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "399c027756d60180f952f960636d8c865a95d239",
          "message": "chore: add checkout step in publish-cli workflow (#229) (#232)",
          "timestamp": "2025-04-22T16:29:27+08:00",
          "tree_id": "e0bec5020ce82f55899ae2621482ff7479095a27",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/399c027756d60180f952f960636d8c865a95d239"
        },
        "date": 1745310730915,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141091598,
            "unit": "ns/op\t 1593341 B/op\t   28316 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141091598,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593341,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.41,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "975444310 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.41,
            "unit": "ns/op",
            "extra": "975444310 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "975444310 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "975444310 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "300d362d1f80dc550b5d92d8bcde2d756f9c26f8",
          "message": "chore(deps): bump golang.org/x/net from 0.34.0 to 0.38.0 (#233)\n\nBumps [golang.org/x/net](https://github.com/golang/net) from 0.34.0 to 0.38.0.\n- [Commits](https://github.com/golang/net/compare/v0.34.0...v0.38.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/net\n  dependency-version: 0.38.0\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-22T16:45:58+08:00",
          "tree_id": "78cfd1e7f060bd1897672b9b5bb1d92b5709ab04",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/300d362d1f80dc550b5d92d8bcde2d756f9c26f8"
        },
        "date": 1745311760414,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 143109887,
            "unit": "ns/op\t 1593653 B/op\t   28317 allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 143109887,
            "unit": "ns/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593653,
            "unit": "B/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.12,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "953646408 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.12,
            "unit": "ns/op",
            "extra": "953646408 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "953646408 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "953646408 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ff2949924fdffc9082b8520c00defa921db34f7",
          "message": "chore: update build-push workflow to skip builds on pull requests (#233) (#234)\n\n* chore: update build-push workflow to skip builds on pull requests (#233)\n\n- Modified the conditional for the build job to skip execution on pull requests when the `skip_on_pr` flag is set to true for specific services.\n\n* optimize",
          "timestamp": "2025-04-22T16:55:07+08:00",
          "tree_id": "17aeeb98d005e82c01b88e43006a88d251ecbabc",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/8ff2949924fdffc9082b8520c00defa921db34f7"
        },
        "date": 1745312269355,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 143251771,
            "unit": "ns/op\t 1593636 B/op\t   28317 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 143251771,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593636,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.38,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "982955383 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.38,
            "unit": "ns/op",
            "extra": "982955383 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "982955383 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "982955383 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9da6137926c750b9bd9382c1c7ad1420f931a2f5",
          "message": "chore(deps): bump github.com/redis/go-redis/v9 from 9.5.3 to 9.5.5 (#235)\n\nBumps [github.com/redis/go-redis/v9](https://github.com/redis/go-redis) from 9.5.3 to 9.5.5.\n- [Release notes](https://github.com/redis/go-redis/releases)\n- [Changelog](https://github.com/redis/go-redis/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/redis/go-redis/compare/v9.5.3...v9.5.5)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/redis/go-redis/v9\n  dependency-version: 9.5.5\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-04-22T17:31:20+08:00",
          "tree_id": "66ebda4fe88b1a1698498425f02b9d226cf46f41",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9da6137926c750b9bd9382c1c7ad1420f931a2f5"
        },
        "date": 1745314485781,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141087930,
            "unit": "ns/op\t 1593299 B/op\t   28316 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141087930,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593299,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.87,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "989154942 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.87,
            "unit": "ns/op",
            "extra": "989154942 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "989154942 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "989154942 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0498dda3a4b43549bb6ed51537c05f1aca807d0",
          "message": "Merge branch 'main' into feat/auto-scale",
          "timestamp": "2025-04-22T19:41:21+08:00",
          "tree_id": "d2e247871432995069d4e73310368a922fa381d9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c0498dda3a4b43549bb6ed51537c05f1aca807d0"
        },
        "date": 1745322727577,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.06,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "990543537 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.06,
            "unit": "ns/op",
            "extra": "990543537 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "990543537 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "990543537 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "distinct": true,
          "id": "f9bedbad4eccbef13bc46bae72e7f28cf7e1db92",
          "message": "fix: ci",
          "timestamp": "2025-04-22T19:58:54+08:00",
          "tree_id": "ee0ae8de7713672068125fcf748f84456793ee2c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f9bedbad4eccbef13bc46bae72e7f28cf7e1db92"
        },
        "date": 1745323861737,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.83,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "990959812 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.83,
            "unit": "ns/op",
            "extra": "990959812 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "990959812 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "990959812 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "distinct": true,
          "id": "01ef5f27a311e52cec26e4cabb3d83c56e72303a",
          "message": "fix: ci",
          "timestamp": "2025-04-22T20:04:14+08:00",
          "tree_id": "0b17b255126018b9035bf2c2a37851011acf17d9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/01ef5f27a311e52cec26e4cabb3d83c56e72303a"
        },
        "date": 1745324235614,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.16,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "971695618 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.16,
            "unit": "ns/op",
            "extra": "971695618 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "971695618 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "971695618 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "admin@srmxy.cn",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "distinct": true,
          "id": "225742aa94a738c7c2ef41f11b843ec00b984480",
          "message": "optimize: load balancing",
          "timestamp": "2025-04-22T20:40:48+08:00",
          "tree_id": "1702bb1abb3624acad69d8cbf1ffd6422bf49d2c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/225742aa94a738c7c2ef41f11b843ec00b984480"
        },
        "date": 1745326227813,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.15,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "989561757 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.15,
            "unit": "ns/op",
            "extra": "989561757 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "989561757 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "989561757 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea67e810ddcd795466e4cd1a8fcedda19454a033",
          "message": "feat: add backward compatibility for LLMResultChunk and new test case (#240)\n\n- Implemented a compatibility layer in LLMResultChunk to ensure backward compatibility with the old format by adding a `PromptMessages` field.\n- Added a new test case `TestLLMResultChunkCompatibility` to verify the JSON marshaling behavior of the updated LLMResultChunk structure.",
          "timestamp": "2025-04-24T13:37:46+08:00",
          "tree_id": "0724b935e2d4193c30d686f5ec5b1660b13e9d1b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ea67e810ddcd795466e4cd1a8fcedda19454a033"
        },
        "date": 1745473231934,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141768634,
            "unit": "ns/op\t 1593368 B/op\t   28316 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141768634,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593368,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.97,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "989799157 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.97,
            "unit": "ns/op",
            "extra": "989799157 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "989799157 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "989799157 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9730b7dc63bd9c1eb05cf2c0f36755738a162868",
          "message": "tests: enhance integration testing for specific plugins (#242)\n\n* feat: enhance integration testing for specific plugins\n\n- Added integration tests for the official agent, including test data for agent strategy invocation.\n- Introduced JSON schema generation and validation utilities to ensure proper request formatting.\n- Enhanced mock invocation handling in the plugin manager to support tool parameters.\n- Added new test utilities for simulating OpenAI server responses and managing plugin runtime.\n\n* fix: update RunOnce function to return response stream and enhance integration test\n\n- Modified the RunOnce function to return a response stream instead of an error, allowing for better handling of streamed responses.\n- Updated the integration test for the official agent to read from the response stream, ensuring proper validation of the agent strategy invocation.",
          "timestamp": "2025-04-24T16:33:50+08:00",
          "tree_id": "3fe97f790194dc28f74a7ba43f573fc45c1bd575",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9730b7dc63bd9c1eb05cf2c0f36755738a162868"
        },
        "date": 1745483793372,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141508021,
            "unit": "ns/op\t 1594183 B/op\t   28317 allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141508021,
            "unit": "ns/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1594183,
            "unit": "B/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.65,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "987052456 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.65,
            "unit": "ns/op",
            "extra": "987052456 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "987052456 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "987052456 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mr.nikoru918@gmail.com",
            "name": "Hironori Yamamoto",
            "username": "hiro-o918"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2406e0a09ff0826b817ed520a271c1ab3805c61a",
          "message": "feat: implement gcs storage (#237)\n\nCo-authored-by: Hironori Yamamoto <hironori-yamamoto@m3.com>",
          "timestamp": "2025-04-25T13:29:08+08:00",
          "tree_id": "f8adb69f0a1b41e41f87595b62890123cf0d56ba",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2406e0a09ff0826b817ed520a271c1ab3805c61a"
        },
        "date": 1745559184486,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140664000,
            "unit": "ns/op\t 1593377 B/op\t   28316 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140664000,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593377,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.92,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "985532454 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.92,
            "unit": "ns/op",
            "extra": "985532454 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "985532454 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "985532454 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "00730b67c3841a32ac23c418b0f9274fabd64e9e",
          "message": "refactor: replace baseSSEService with baseSSEWithSession in multiple service files (#244)\n\n- Introduced baseSSEWithSession to streamline session management across various service functions.\n- Updated InvokeAgentStrategy, InvokeLLM, InvokeTextEmbedding, InvokeRerank, InvokeTTS, InvokeSpeech2Text, InvokeModeration, ValidateProviderCredentials, ValidateModelCredentials, GetTTSModelVoices, GetTextEmbeddingNumTokens, GetAIModelSchema, and GetLLMNumTokens to utilize the new session handling approach, improving code readability and maintainability.",
          "timestamp": "2025-04-25T18:34:46+08:00",
          "tree_id": "af963447ad594856d965f8e553f31a2663685585",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/00730b67c3841a32ac23c418b0f9274fabd64e9e"
        },
        "date": 1745577446067,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139231238,
            "unit": "ns/op\t 1593705 B/op\t   28316 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139231238,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593705,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.12,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "983818504 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.12,
            "unit": "ns/op",
            "extra": "983818504 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "983818504 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "983818504 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "taeyoung613@gmail.com",
            "name": "Taeyoung Park",
            "username": "taeyoungpark"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d83258371b0a051d50ec4fbbdfa99a32dffcf4e",
          "message": " Add optional Redis username authentication (#218)\n\n* You can include username for Redis Auth\n\n* Redis auth with username - test code update\n\n* fix: tests\n\n---------\n\nCo-authored-by: Yeuoly <admin@srmxy.cn>",
          "timestamp": "2025-04-25T20:42:14+08:00",
          "tree_id": "716ade3701822df44166329021b78c2aed1bc307",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5d83258371b0a051d50ec4fbbdfa99a32dffcf4e"
        },
        "date": 1745585110259,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 148297152,
            "unit": "ns/op\t 1593570 B/op\t   28317 allocs/op",
            "extra": "232 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 148297152,
            "unit": "ns/op",
            "extra": "232 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593570,
            "unit": "B/op",
            "extra": "232 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "232 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.57,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "946875913 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.57,
            "unit": "ns/op",
            "extra": "946875913 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "946875913 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "946875913 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "99897242+chiehw@users.noreply.github.com",
            "name": "Chieh Wang",
            "username": "chiehw"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1121069521aeb714184b52957ac68a94bf2cf2cf",
          "message": "feat: Add Citations and Attributions to Agent Node (#236)\n\n* feat: support var-selector params & surpport retriever_resources messsage\n\n* opt: rename var-selector to any",
          "timestamp": "2025-04-27T13:41:21+08:00",
          "tree_id": "ec9b2199b254653463337293e475fda490a75dbb",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1121069521aeb714184b52957ac68a94bf2cf2cf"
        },
        "date": 1745732646855,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137816806,
            "unit": "ns/op\t 1593256 B/op\t   28316 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137816806,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593256,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.6,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "994132584 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.6,
            "unit": "ns/op",
            "extra": "994132584 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "994132584 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "994132584 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d80630acd59e02f54812aed197853cfa0034dbea",
          "message": "feat: implement OAuth functionality (#245)\n\n* feat: implement OAuth functionality in plugin daemon\n\n- Added OAuth service methods for getting authorization URLs and credentials.\n- Updated access types to include OAuth-related actions.\n- Created new controller for handling OAuth requests.\n- Introduced entities for OAuth results and requests.\n- Enhanced plugin entities to support OAuth schema in tool declarations.\n\n* feat: add OAuth endpoints for authorization and credentials retrieval\n\n- Introduced new POST endpoints for obtaining authorization URLs and credentials in the OAuth controller.\n- Enhanced the plugin dispatch group to include these new OAuth routes, improving integration with OAuth services.",
          "timestamp": "2025-04-27T13:59:57+08:00",
          "tree_id": "f72bb5e53f9732e5f93cd2568f99daa173ee0a29",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d80630acd59e02f54812aed197853cfa0034dbea"
        },
        "date": 1745733764499,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138558126,
            "unit": "ns/op\t 1593650 B/op\t   28316 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138558126,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593650,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.33,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "997990780 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.33,
            "unit": "ns/op",
            "extra": "997990780 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "997990780 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "997990780 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d13fb55f4f0b387432cd9b9f6567843e2431cb41",
          "message": "Refactor/oauth parameters (#247)\n\n* feat: implement OAuth functionality in plugin daemon\n\n- Added OAuth service methods for getting authorization URLs and credentials.\n- Updated access types to include OAuth-related actions.\n- Created new controller for handling OAuth requests.\n- Introduced entities for OAuth results and requests.\n- Enhanced plugin entities to support OAuth schema in tool declarations.\n\n* feat: add OAuth endpoints for authorization and credentials retrieval\n\n- Introduced new POST endpoints for obtaining authorization URLs and credentials in the OAuth controller.\n- Enhanced the plugin dispatch group to include these new OAuth routes, improving integration with OAuth services.\n\n* refactor: clean up OAuth entity and request structures\n\n- Removed unused validation logic and constants from the OAuth entity file.\n- Added required provider field to OAuth request structures for better validation and clarity.",
          "timestamp": "2025-04-27T14:35:43+08:00",
          "tree_id": "1a7579c9eac2b3db6d3770632509a6e7331a6161",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d13fb55f4f0b387432cd9b9f6567843e2431cb41"
        },
        "date": 1745735917336,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138948407,
            "unit": "ns/op\t 1593024 B/op\t   28316 allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138948407,
            "unit": "ns/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593024,
            "unit": "B/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.23,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "982843048 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.23,
            "unit": "ns/op",
            "extra": "982843048 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "982843048 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "982843048 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee540bc2209bca6792b0f8d62b8f37ce27d16ae3",
          "message": "feat: enhance plugin initialization with configurable parameters (#248)\n\n* feat: enhance plugin initialization with configurable parameters\n\n- Added new flags for plugin initialization, allowing users to specify author, name, description, and various permissions.\n- Implemented InitPluginWithFlags function to handle the new parameters and validate input.\n- Introduced methods to set category, language, and minimal Dify version within the plugin model.\n- Enhanced profile management by adding methods to set author and name directly.\n- Improved category and language selection with dedicated setter methods.\n\n* add enum\n\n* add tests",
          "timestamp": "2025-04-27T17:29:26+08:00",
          "tree_id": "7def44d7dd36c3dd75523a1c7afee2d226d350e3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ee540bc2209bca6792b0f8d62b8f37ce27d16ae3"
        },
        "date": 1745746333715,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139648779,
            "unit": "ns/op\t 1593845 B/op\t   28316 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139648779,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593845,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.21,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "982338816 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.21,
            "unit": "ns/op",
            "extra": "982338816 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "982338816 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "982338816 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad71e7ae261709bbdbfb7e07271a1af8ab5229d6",
          "message": "refactor: move validation logic for plugin initialization under quick flag (#249)\n\n- Updated the InitPluginWithFlags function to conditionally validate the plugin name, author, and description only when the quick flag is set.\n- This change improves the flexibility of the plugin initialization process by allowing bypassing validation in certain scenarios.",
          "timestamp": "2025-04-27T17:59:03+08:00",
          "tree_id": "6c8c32a6ae453de34c6479d801cfe6e2660ff18f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ad71e7ae261709bbdbfb7e07271a1af8ab5229d6"
        },
        "date": 1745748112678,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138136288,
            "unit": "ns/op\t 1593193 B/op\t   28316 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138136288,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593193,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.82,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "997958934 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.82,
            "unit": "ns/op",
            "extra": "997958934 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "997958934 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "997958934 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18a251a82313a00c358b8ee6fcff9054b21eef11",
          "message": "fix: update moderation model docstring to reflect plugin name correctly (#250)\n\n- Modified the docstring in the moderation model to use the correct format for the plugin name, enhancing clarity and consistency in the documentation.",
          "timestamp": "2025-04-27T18:11:37+08:00",
          "tree_id": "28c7e7f0e965508ec573608f81879bd7c09b8f41",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/18a251a82313a00c358b8ee6fcff9054b21eef11"
        },
        "date": 1745748862132,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138327416,
            "unit": "ns/op\t 1593543 B/op\t   28317 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138327416,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593543,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.18,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "982733634 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.18,
            "unit": "ns/op",
            "extra": "982733634 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "982733634 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "982733634 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "61bd7d9c8a13dcb5320ad5f6db7190e7a646c98c",
          "message": "feat: add configurable stdio buffer sizes for plugins (#256)\n\n- Introduced new configuration options for plugin stdio buffer sizes in the .env.example file.\n- Updated the PluginManager and LocalPluginRuntime to utilize these new buffer size settings.\n- Enhanced the stdioHolder to accept buffer size configurations, improving plugin output handling.\n- Modified related tests to accommodate the new stdioHolder configuration structure.",
          "timestamp": "2025-04-30T15:28:34+08:00",
          "tree_id": "f9a043e96f5e0a3338372cf7e33acddc96e3177f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/61bd7d9c8a13dcb5320ad5f6db7190e7a646c98c"
        },
        "date": 1745998347479,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138413473,
            "unit": "ns/op\t 1593460 B/op\t   28316 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138413473,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593460,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.17,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "993655850 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.17,
            "unit": "ns/op",
            "extra": "993655850 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "993655850 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "993655850 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "quicksandzn@gmail.com",
            "name": "quicksand",
            "username": "quicksandznzn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2858ac210cd1573dd11e700aa81bd3a4edb39c7b",
          "message": "optimize (db): add db pool config (#251)",
          "timestamp": "2025-04-30T15:36:35+08:00",
          "tree_id": "6a224c01f5ca441033f09daa3e17eda81d05ec32",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2858ac210cd1573dd11e700aa81bd3a4edb39c7b"
        },
        "date": 1745998825855,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142518160,
            "unit": "ns/op\t 1593524 B/op\t   28317 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142518160,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593524,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.22,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "928951952 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.22,
            "unit": "ns/op",
            "extra": "928951952 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "928951952 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "928951952 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "slm_1990@126.com",
            "name": "Good Wood",
            "username": "LeeeeeeM"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "977665e73b600c247b132bc958284b7f296c5231",
          "message": "feat: add read & write timeout config (#259)\n\n* feat: add read & write timeout config\n\n* refactor: update Dify invocation configuration to use structured payload\n\n- Changed the Dify invocation daemon to accept a structured payload for initialization, improving clarity and maintainability.\n- Updated related configuration variables in the .env.example file to reflect the new naming convention for backwards invocation timeouts.\n- Adjusted tests and plugin manager to accommodate the new payload structure.\n\n---------\n\nCo-authored-by: Yeuoly <admin@srmxy.cn>",
          "timestamp": "2025-05-06T13:08:02+08:00",
          "tree_id": "701c71fc4474379123d20a2b32a97e901f886b1d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/977665e73b600c247b132bc958284b7f296c5231"
        },
        "date": 1746508307980,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139633054,
            "unit": "ns/op\t 1593429 B/op\t   28316 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139633054,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593429,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.91,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981067863 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.91,
            "unit": "ns/op",
            "extra": "981067863 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981067863 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981067863 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ebe7fdf655939ccab8eda12c1892919b5af342f",
          "message": "fix: improve line processing in StdioRequestReader (#260)\n\n* fix: improve line processing in StdioRequestReader\n\n- Replaced synchronous stdin reading with asynchronous data retrieval.\n- Enhanced line processing to skip empty lines and handle incomplete data more effectively, improving overall robustness of the request reading mechanism.\n\n* feat: add asynchronous reading to StdioRequestReader\n\n- Implemented the _read_async method to read data from stdin in 64KB chunks, optimizing data retrieval.\n- This enhancement improves the efficiency of the request reading process in the StdioRequestReader class.",
          "timestamp": "2025-05-06T15:09:54+08:00",
          "tree_id": "7e3e575a172e0eb95f1e143b6fa4012495c4bdea",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1ebe7fdf655939ccab8eda12c1892919b5af342f"
        },
        "date": 1746515632303,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141888694,
            "unit": "ns/op\t 1593458 B/op\t   28316 allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141888694,
            "unit": "ns/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593458,
            "unit": "B/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.09,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "997479056 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.09,
            "unit": "ns/op",
            "extra": "997479056 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "997479056 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "997479056 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "62681807+bravomark@users.noreply.github.com",
            "name": "bravomark",
            "username": "bravomark"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7492a3d8cdd1f028199de67e6671ef8a4c2c559a",
          "message": "feat: Support Alibaba Cloud OSS (#261)\n\n* feat: support aliyun OSS\n\n* feat: support aliyun OSS",
          "timestamp": "2025-05-07T16:46:18+08:00",
          "tree_id": "0523fa3668cd4721049520dbeed9761767ebdcc0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7492a3d8cdd1f028199de67e6671ef8a4c2c559a"
        },
        "date": 1746607811207,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138440989,
            "unit": "ns/op\t 1593928 B/op\t   28317 allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138440989,
            "unit": "ns/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593928,
            "unit": "B/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.88,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "996924553 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.88,
            "unit": "ns/op",
            "extra": "996924553 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "996924553 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "996924553 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d02885674a3e391e2941b838403d09ba32055b84",
          "message": "feat: add repository URL support for plugin manifest (#262)\n\n* feat: add repository URL support for plugin manifest\n\n- Introduced a new optional flag for specifying the plugin repository URL during initialization.\n- Updated the InitPluginWithFlags function to handle the new repository parameter.\n- Enhanced profile management to include repository input.\n- Modified related tests to validate the new repository functionality.\n\n* fix: improve input validation in profile checkRule method\n\n- Updated the checkRule method to ensure cursor is within valid range before checking for empty input values. This change prevents potential out-of-bounds errors and enhances the robustness of the input validation process.",
          "timestamp": "2025-05-07T18:35:38+08:00",
          "tree_id": "a495b8a0e4baa16a77a05a3f1a52e4f0601b4d4b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d02885674a3e391e2941b838403d09ba32055b84"
        },
        "date": 1746614306639,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141632802,
            "unit": "ns/op\t 1593269 B/op\t   28316 allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141632802,
            "unit": "ns/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593269,
            "unit": "B/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.19,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "976410202 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.19,
            "unit": "ns/op",
            "extra": "976410202 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "976410202 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "976410202 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a7e23fcb13955562ab9c8085a021090960beec7",
          "message": "fix: update stdio buffer size configuration in stdioHolder (#273)\n\n- Adjusted the buffer size settings in the stdioHolder to utilize configurable values for stdout buffer size and maximum buffer size, enhancing flexibility in plugin output handling.",
          "timestamp": "2025-05-09T12:28:14+08:00",
          "tree_id": "1430c0b38c3c6b2df8a2f10cbdce98196668e9ac",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7a7e23fcb13955562ab9c8085a021090960beec7"
        },
        "date": 1746765063076,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139993821,
            "unit": "ns/op\t 1593731 B/op\t   28317 allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139993821,
            "unit": "ns/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593731,
            "unit": "B/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.05,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.05,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f99e0e8119720eb94972772cc73c6c3ab23236ee",
          "message": "feat: add input validation for installed bucket path (#264)\n\n- Implemented validation in NewInstalledBucket to log warnings for non-alphanumeric starting characters and empty paths for installedPath.\n- Updated parameter naming for consistency across methods in InstalledBucket, enhancing code clarity.",
          "timestamp": "2025-05-09T12:28:47+08:00",
          "tree_id": "a0b65f858f6e9a6493cbf440b23c1bdc29178c1e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f99e0e8119720eb94972772cc73c6c3ab23236ee"
        },
        "date": 1746765092334,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141482491,
            "unit": "ns/op\t 1593834 B/op\t   28316 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141482491,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593834,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.16,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "979537180 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.16,
            "unit": "ns/op",
            "extra": "979537180 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "979537180 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "979537180 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "liangbowen@gf.com.cn",
            "name": "Bowen Liang",
            "username": "bowenliang123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de29e4ba1870a79979399cb55087e431ef09a2fa",
          "message": "update (#271)",
          "timestamp": "2025-05-09T12:38:47+08:00",
          "tree_id": "ee95afa182e48a71806ceace1ae1524d781c6360",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/de29e4ba1870a79979399cb55087e431ef09a2fa"
        },
        "date": 1746765691152,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139092967,
            "unit": "ns/op\t 1593440 B/op\t   28316 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139092967,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593440,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.31,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981873210 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.31,
            "unit": "ns/op",
            "extra": "981873210 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981873210 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981873210 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "liangbowen@gf.com.cn",
            "name": "Bowen Liang",
            "username": "bowenliang123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07e92a85b5f4ea3213099911e349a1a3e60d0b94",
          "message": "add scripts (#272)",
          "timestamp": "2025-05-09T12:40:04+08:00",
          "tree_id": "0138f70c76203ab0dacdf0d9ec3c854aa64a334a",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/07e92a85b5f4ea3213099911e349a1a3e60d0b94"
        },
        "date": 1746765768819,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140803568,
            "unit": "ns/op\t 1593368 B/op\t   28316 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140803568,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593368,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.97,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "995853187 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.97,
            "unit": "ns/op",
            "extra": "995853187 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "995853187 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "995853187 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "liangbowen@gf.com.cn",
            "name": "Bowen Liang",
            "username": "bowenliang123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5193a3ff4d601d8197c9523adea5d1cf42ad7830",
          "message": "update (#266)",
          "timestamp": "2025-05-09T12:41:39+08:00",
          "tree_id": "7ce847af7116ac1a3d780721df68f96e7dee9ee9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5193a3ff4d601d8197c9523adea5d1cf42ad7830"
        },
        "date": 1746765864623,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142088926,
            "unit": "ns/op\t 1593818 B/op\t   28317 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142088926,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593818,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.74,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "984273422 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.74,
            "unit": "ns/op",
            "extra": "984273422 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "984273422 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "984273422 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "liangbowen@gf.com.cn",
            "name": "Bowen Liang",
            "username": "bowenliang123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e655881e6fa6c15d72f649449b7798e0b3551b39",
          "message": "feat: support REMOTE_INSTALL_URL in plugin cli template (#279)\n\n* set REMOTE_INSTALL_URL in .env.example\n\n* update GUIDE.md\n\n* remove REMOTE_INSTALL_PORT config in GUIDE.md\n\n* remove REMOTE_INSTALL_PORT config in GUIDE.md\n\n* update REMOTE_INSTALL_URL config in GUIDE.md\n\n* update REMOTE_INSTALL_URL config in GUIDE.md",
          "timestamp": "2025-05-13T14:24:23+08:00",
          "tree_id": "cbdc9d1ff063e36ee86dfa8b2e0f021a9d095855",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/e655881e6fa6c15d72f649449b7798e0b3551b39"
        },
        "date": 1747117698154,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139607622,
            "unit": "ns/op\t 1593594 B/op\t   28317 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139607622,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593594,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.22,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "977879695 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.22,
            "unit": "ns/op",
            "extra": "977879695 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "977879695 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "977879695 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "liangbowen@gf.com.cn",
            "name": "Bowen Liang",
            "username": "bowenliang123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fa2ac6dd2cd82df079743106dc357486379785a2",
          "message": "dep: bump dify_plugin in plugin dependency template to 0.2.x (#278)\n\n* bump dify_plugin to 0.2.x\n\n* dify_plugin>=0.2.0,<0.3.0",
          "timestamp": "2025-05-13T17:13:56+08:00",
          "tree_id": "fba0b2a9e2e0d2d9b3ee218b8e80497d6c58c4d5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/fa2ac6dd2cd82df079743106dc357486379785a2"
        },
        "date": 1747127868669,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140682954,
            "unit": "ns/op\t 1593065 B/op\t   28316 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140682954,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593065,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.74,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.74,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d884cab8aec86ab9a27c5c3ca1ebd5686c8e3db7",
          "message": "feat: add plugin reinstallation functionality and admin API support (#285)\n\n* feat: add plugin reinstallation functionality and admin API support\n\n- Implemented ReinstallToAWSFromPkg method to allow reinstallation of plugins on AWS Lambda, updating function URL and name.\n- Added clearServerlessRuntimeCache method to manage serverless runtime cache.\n- Enhanced LaunchPlugin to support an ignoreIdempotent flag for forced reinstallation.\n- Introduced admin API endpoints for plugin reinstallation, secured with an API key validation middleware.\n- Updated configuration to include AdminApiEnabled and AdminApiKey settings.\n\n* refactor: update plugin reinstallation endpoint and improve unauthorized response\n\n- Changed the plugin reinstallation endpoint from \"/plugins/reinstall\" to \"/plugin/serverless/reinstall\" for better clarity.\n- Modified the unauthorized response in the AdminAPIKey middleware to return a more descriptive JSON message.",
          "timestamp": "2025-05-15T15:22:25+08:00",
          "tree_id": "c0db8072e3ec38f9edb9b6da8e46a75be9bb2ced",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d884cab8aec86ab9a27c5c3ca1ebd5686c8e3db7"
        },
        "date": 1747293983258,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139910451,
            "unit": "ns/op\t 1593534 B/op\t   28316 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139910451,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593534,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.58,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "978430635 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.58,
            "unit": "ns/op",
            "extra": "978430635 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "978430635 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "978430635 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a22b9c17f004e0fb044242a2bc7df67f8ff3f169",
          "message": "feat: add fake OpenAI server for local runtime benchmarking (#286)\n\n- Introduced a new test file to implement a fake OpenAI server that streams responses for benchmarking purposes.\n- Updated the existing benchmark test to utilize the new fake server, enhancing the testing environment for local plugin runtime invocations.\n- Refactored the package name in the benchmark test file for clarity and consistency.",
          "timestamp": "2025-05-15T15:42:43+08:00",
          "tree_id": "67880350c0534a9bce91fb14245a402afcc46a7c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a22b9c17f004e0fb044242a2bc7df67f8ff3f169"
        },
        "date": 1747295196431,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138286130,
            "unit": "ns/op\t 1593643 B/op\t   28316 allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138286130,
            "unit": "ns/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593643,
            "unit": "B/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.25,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "993018589 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.25,
            "unit": "ns/op",
            "extra": "993018589 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "993018589 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "993018589 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "31d7c7417ebeb878041e63af46bcb7fed242713a",
          "message": "feat[0.1.0]: introduce 'run' command for local plugin execution (#283)\n\n* feat: introduce 'run' command for local plugin execution\n\n- Added a new command `run` to launch plugins locally, allowing communication through stdin/stdout.\n- Removed the previous `test` command and its associated functionality to streamline the plugin testing process.\n\n* feat: enhance 'run' command with TCP support\n\n- Introduced a new `RunPluginPayload` structure to encapsulate plugin execution parameters.\n- Added TCP communication mode to the `run` command, allowing multiple client connections.\n- Updated command flags to configure run mode and logging options.\n- Implemented client handling and server creation for both stdin/stdout and TCP modes.\n\n* docs: improve comments in RunPlugin function for clarity\n\n- Enhanced comments to provide clearer explanations of the plugin decoding process and the creation of client streams for both stdin/stdout and TCP modes.\n- Updated comments to reflect the functionality and behavior of the plugin execution flow.\n\n* refactor: update command structure and enhance plugin invocation handling\n\n- Changed the command structure to add `runPluginCommand` under `pluginCommand` for better organization.\n- Introduced `InvokePluginPayload` type to encapsulate plugin invocation details.\n- Enhanced `RunPlugin` function to handle responses and errors more effectively, including logging to stdout.\n- Updated client handling to support session management and improved error handling during plugin invocation.\n- Renamed TCP server creation function for consistency.\n\n* feat: enhance plugin response handling and logging capabilities\n\n- Added a new flag `--response-format` to specify the output format (text or json) for plugin responses.\n- Introduced a `logger` to manage logging output to stdout with timestamps and file information.\n- Updated `logResponse` and `systemLog` functions to handle different response formats.\n- Enhanced `handleClient` and `RunPlugin` functions to utilize the new response format feature.\n- Implemented signal handling to clean up temporary directories on shutdown.\n\n* feat: enhance plugin response structure and logging\n\n- Added `InvokeID` to `InvokePluginPayload` and `GenericResponse` for better tracking of plugin invocations.\n- Updated `logResponse` to include `InvokeID` in error responses for improved debugging.\n- Enhanced client handling in `handleClient` to log plugin readiness and received requests.\n- Refactored client stream creation for better readability and consistency.\n\n* feat: add plugin invoke end response type and logging\n\n- Introduced `GENERIC_RESPONSE_TYPE_PLUGIN_INVOKE_END` to enhance response tracking for plugin invocations.\n- Updated `handleClient` to log the end of plugin invocation, improving visibility into the plugin lifecycle.\n\n* chore: remove fullfeature tags",
          "timestamp": "2025-05-16T14:20:29+08:00",
          "tree_id": "f833b2ce84ada4d54052b434824dd87c8b7286cc",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/31d7c7417ebeb878041e63af46bcb7fed242713a"
        },
        "date": 1747376656380,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139743469,
            "unit": "ns/op\t 1594128 B/op\t   28318 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139743469,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1594128,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28318,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.47,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "974906042 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.47,
            "unit": "ns/op",
            "extra": "974906042 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "974906042 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "974906042 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "62681807+bravomark@users.noreply.github.com",
            "name": "bravomark",
            "username": "bravomark"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "458542ca9fd325337475c553a34f953b0d0e8716",
          "message": "fix: Fix the issue where the List method of Alibaba Cloud OSS did not correctly return plugin file paths. (#287)",
          "timestamp": "2025-05-20T14:11:57+08:00",
          "tree_id": "5c34dea98de36875ab9327434cd93aaf863fa205",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/458542ca9fd325337475c553a34f953b0d0e8716"
        },
        "date": 1747721753278,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141360653,
            "unit": "ns/op\t 1593336 B/op\t   28317 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141360653,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593336,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.52,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "994082896 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.52,
            "unit": "ns/op",
            "extra": "994082896 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "994082896 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "994082896 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "erigocn@gmail.com",
            "name": "Zhi",
            "username": "erigo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6b112bc8b56ffaef3625f1098acaf067204bcc8a",
          "message": "feat(redis): Add support for Redis Sentinel mode (#276)\n\n* feat(redis): Add support for Redis Sentinel mode\n\nAdded support for Redis Sentinel mode to the Redis client, enabling automatic discovery and connection to the primary node through Sentinel. Updated relevant configuration files and initialization logic to support Sentinel mode configuration and connection.\n\n* add lost RedisUser.",
          "timestamp": "2025-05-20T14:23:01+08:00",
          "tree_id": "52f4f6f60c8a52a509af2265c1d7674bdf0ea07e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6b112bc8b56ffaef3625f1098acaf067204bcc8a"
        },
        "date": 1747722353606,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139413313,
            "unit": "ns/op\t 1593537 B/op\t   28317 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139413313,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593537,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.95,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "989552910 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.95,
            "unit": "ns/op",
            "extra": "989552910 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "989552910 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "989552910 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c799d90e884dc73cb62fecd0df901380c224d14c",
          "message": "chore: coding style (#291)\n\n- Renamed parameters for consistency and clarity, changing `tenant_id`, `plugin_unique_identifier`, and `install_type` to `tenantId`, `pluginUniqueIdentifier`, and `installType` respectively across multiple functions.\n- Updated corresponding database queries to reflect the new parameter names, enhancing code readability and maintainability.",
          "timestamp": "2025-05-20T17:14:44+08:00",
          "tree_id": "d2d740a6ee22dc3a7453ded8d258f27ea022ff36",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c799d90e884dc73cb62fecd0df901380c224d14c"
        },
        "date": 1747732658537,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141348315,
            "unit": "ns/op\t 1593802 B/op\t   28317 allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141348315,
            "unit": "ns/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593802,
            "unit": "B/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.52,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "987837642 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.52,
            "unit": "ns/op",
            "extra": "987837642 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "987837642 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "987837642 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a1da25d5901b22a79502bce6c252a7350dc4bd0",
          "message": "feat: Enhance plugin signing with authorized category verification (#293)\n\n* feat: Enhance plugin signing with authorized category verification\n\n- Added support for an `authorized_category` flag in the signature command to validate the category before signing.\n- Updated the `Sign` function to accept a verification parameter, allowing for category-based signing.\n- Enhanced error handling for invalid categories during the signing process.\n- Updated tests to cover new verification scenarios and ensure proper functionality with the authorized category.\n\n* fix\n\n* fix\n\n* test\n\n* test: Add unit test for plugin verification without verification field\n\n- Introduced a new test case to verify the behavior of plugins that lack a verification field.\n- Updated the signature_test.go file to include the test, ensuring proper functionality of the signing process.\n- Removed the outdated verifier_test.go file and associated test data to streamline the codebase.",
          "timestamp": "2025-05-21T20:05:45+08:00",
          "tree_id": "777d56028899195576ddd65c6f7459404b87efe6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9a1da25d5901b22a79502bce6c252a7350dc4bd0"
        },
        "date": 1747829318508,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 144759148,
            "unit": "ns/op\t 1594139 B/op\t   28318 allocs/op",
            "extra": "238 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 144759148,
            "unit": "ns/op",
            "extra": "238 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1594139,
            "unit": "B/op",
            "extra": "238 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28318,
            "unit": "allocs/op",
            "extra": "238 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.53,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "986140659 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.53,
            "unit": "ns/op",
            "extra": "986140659 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "986140659 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "986140659 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "altair96wby@gmail.com",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cdf3493c353738a4c497219e1fe54dac4843fc4b",
          "message": "Update issue templates",
          "timestamp": "2025-05-22T16:46:13+08:00",
          "tree_id": "5fecbd502ba4f2a7c3e0b71244c039182131c6d6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/cdf3493c353738a4c497219e1fe54dac4843fc4b"
        },
        "date": 1747903746290,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142651575,
            "unit": "ns/op\t 1593977 B/op\t   28318 allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142651575,
            "unit": "ns/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593977,
            "unit": "B/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28318,
            "unit": "allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.17,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.17,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8380c1d6faa8976acab08269093beb505f036a73",
          "message": "fix(lock): Add concurrency test for Redis lock functionality (#305)\n\n- Introduced a new test case `TestLock` to validate the behavior of the Redis locking mechanism under concurrent access.\n- Enhanced the `Lock` function to improve error handling and ensure proper locking behavior.\n- Utilized `sync.WaitGroup` and atomic operations to measure wait times during lock acquisition, ensuring the lock behaves as expected under high concurrency.",
          "timestamp": "2025-05-23T14:39:37+08:00",
          "tree_id": "d32f48184ab1301d539f3fffc2e39a22a13bcf47",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/8380c1d6faa8976acab08269093beb505f036a73"
        },
        "date": 1747982553714,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139466199,
            "unit": "ns/op\t 1593296 B/op\t   28317 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139466199,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593296,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.74,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "977214750 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.74,
            "unit": "ns/op",
            "extra": "977214750 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "977214750 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "977214750 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d28e0ceed2bcca29dd5e92596c906f71fbb995a",
          "message": "feat: Add code generation for plugin controllers and services (#301)\n\n* feat: Add code generation for plugin controllers and services\n\n- Introduced a code generation mechanism for plugin controllers and services, allowing for automatic generation based on defined dispatchers.\n- Created new files for generated controllers, services, and templates to streamline the plugin invocation process.\n- Removed outdated functions related to tool validation and runtime parameters, consolidating functionality into generated files.\n- Updated dependencies in go.mod and go.sum to include necessary packages for the new code generation features.\n\n* fix",
          "timestamp": "2025-05-23T14:57:56+08:00",
          "tree_id": "8758f4b182d8f18b81d0015f47c754068de5dbfe",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3d28e0ceed2bcca29dd5e92596c906f71fbb995a"
        },
        "date": 1747983714286,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139162389,
            "unit": "ns/op\t 1593493 B/op\t   28318 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139162389,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593493,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28318,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.97,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "988813171 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.97,
            "unit": "ns/op",
            "extra": "988813171 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "988813171 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "988813171 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b6906f7eb5c3b311f4f29215d625f32e829350b4",
          "message": "feat: Generate HTTP server routes from template (#306)\n\n* feat: Generate HTTP server routes from template\n\n- Added a new file `http_server.gen.go` to automatically generate HTTP server routes based on defined dispatchers.\n- Refactored existing route definitions in `http_server.go` to utilize the generated routes, improving maintainability.\n- Introduced a code generation function in `generator.go` to create the HTTP server file, enhancing the plugin development workflow.\n- Updated the template for HTTP server generation to streamline route creation for various controllers.\n\n* fix: Update OAuth paths in PluginDispatchers for consistency\n\n- Changed the path for authorization URL from `/oauth/authorization_url` to `/oauth/get_authorization_url`.\n- Updated the path for credentials from `/oauth/credentials` to `/oauth/get_credentials` to align with naming conventions.",
          "timestamp": "2025-05-23T15:27:43+08:00",
          "tree_id": "81a21c026e60a66e16272c6da05e27cae94024da",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b6906f7eb5c3b311f4f29215d625f32e829350b4"
        },
        "date": 1747985426000,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139205345,
            "unit": "ns/op\t 1593467 B/op\t   28317 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139205345,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593467,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.01,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "984414014 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.01,
            "unit": "ns/op",
            "extra": "984414014 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "984414014 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "984414014 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "15627489+NeatGuyCoding@users.noreply.github.com",
            "name": "NeatGuyCoding",
            "username": "NeatGuyCoding"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6b7172d6a60ac4aa6c4d7ca1ab191dca930ab2ec",
          "message": "fix: errChan failed to write response because of panic nil (#296) (#297)\n\n* fix: errChan failed to write response because of panic nil (#296)\n\n* fix: join err and er into a single error using errors.Join, thanks @Yeuoly (#296)\n\n---------\n\nCo-authored-by: NeatGuyCoding <cto@sb>",
          "timestamp": "2025-05-26T11:25:11+08:00",
          "tree_id": "ed39b6d007bc6f3699ea5ac3eaa47e645290d89f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6b7172d6a60ac4aa6c4d7ca1ab191dca930ab2ec"
        },
        "date": 1748230081161,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137694237,
            "unit": "ns/op\t 1593097 B/op\t   28317 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137694237,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593097,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.25,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "964228320 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.25,
            "unit": "ns/op",
            "extra": "964228320 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "964228320 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "964228320 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "478c98da5c7d44108ef98c80e44eebf5a93944d8",
          "message": "fix: signature dose not work as expected, if upload new pkg to old dify (#311)\n\n- Updated the  method in the  interface to remove the  parameter, simplifying its usage.\n- Introduced a new  function to provide a default verification structure.\n- Added a  file to store verification data, improving the plugin signing process.\n- Enhanced tests in  to validate the verification process, ensuring proper handling of success and failure scenarios.\n- Refactored related code to accommodate the new verification structure and improve overall maintainability.",
          "timestamp": "2025-05-26T13:10:34+08:00",
          "tree_id": "8c5bff5c8cc3cf163e0b4ae843164491d8585aeb",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/478c98da5c7d44108ef98c80e44eebf5a93944d8"
        },
        "date": 1748236422389,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139348281,
            "unit": "ns/op\t 1593558 B/op\t   28317 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139348281,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593558,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.07,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "974817550 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.07,
            "unit": "ns/op",
            "extra": "974817550 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "974817550 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "974817550 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "slm_1990@126.com",
            "name": "Good Wood",
            "username": "LeeeeeeM"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2cd64adf3b96c866a0f27d23cd784a2f2d38ab9e",
          "message": "feat: change listPlugin struct & add total (#302)",
          "timestamp": "2025-05-27T12:53:37+08:00",
          "tree_id": "ec0a9fab620ce34d05269ae04ee76a1a9d6900f5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2cd64adf3b96c866a0f27d23cd784a2f2d38ab9e"
        },
        "date": 1748321790547,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 144909005,
            "unit": "ns/op\t 1593885 B/op\t   28317 allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 144909005,
            "unit": "ns/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593885,
            "unit": "B/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.95,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "970114101 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.95,
            "unit": "ns/op",
            "extra": "970114101 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "970114101 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "970114101 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3c68cbeecb7efc4b84ebc2dab481cb62614f85e",
          "message": "add packaged file info when plugin package larger than max size (#312)",
          "timestamp": "2025-05-27T13:02:25+08:00",
          "tree_id": "1d043ea91c0d5edd246607972af5512661715b67",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b3c68cbeecb7efc4b84ebc2dab481cb62614f85e"
        },
        "date": 1748322311944,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139072954,
            "unit": "ns/op\t 1593792 B/op\t   28317 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139072954,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593792,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.23,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "986288181 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.23,
            "unit": "ns/op",
            "extra": "986288181 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "986288181 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "986288181 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3918b377f2888f772b7a86f2e32d019eea4625df",
          "message": "refactor: streamline plugin initialization and update YAML templates for consistency (#313)\n\n- Removed redundant flag retrieval in the plugin initialization process, simplifying the code.\n- Updated permission handling to use a single `permissionRequirement` structure for better clarity and maintainability.\n- Enhanced YAML templates by adding quotes around dynamic values to ensure proper formatting and prevent potential parsing issues.",
          "timestamp": "2025-05-27T19:48:11+08:00",
          "tree_id": "1c3420182b9385b5233f1f082da2a4a8622ab1a5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3918b377f2888f772b7a86f2e32d019eea4625df"
        },
        "date": 1748346659470,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137211823,
            "unit": "ns/op\t 1593935 B/op\t   28317 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137211823,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593935,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.96,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "999987208 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.96,
            "unit": "ns/op",
            "extra": "999987208 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "999987208 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "999987208 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron Wang",
            "username": "41tair"
          },
          "committer": {
            "email": "byron@dify.ai",
            "name": "Byron Wang",
            "username": "41tair"
          },
          "distinct": true,
          "id": "1fb2d1b532ea0c73280651169c8a3a781a612dad",
          "message": "update issute template: add self checks",
          "timestamp": "2025-05-28T19:04:13+08:00",
          "tree_id": "bfb334d6753b654aaab695cdc6543a891731bed9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1fb2d1b532ea0c73280651169c8a3a781a612dad"
        },
        "date": 1748430512311,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140168512,
            "unit": "ns/op\t 1593528 B/op\t   28317 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140168512,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593528,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.66,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981413559 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.66,
            "unit": "ns/op",
            "extra": "981413559 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981413559 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981413559 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "novice12185727@gmail.com",
            "name": "Novice",
            "username": "Nov1c444"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0167554a0379d177d29eb1775e41e50b955853db",
          "message": "feat: add mcp tool type (#315)",
          "timestamp": "2025-05-30T14:05:20+08:00",
          "tree_id": "a9120464f848f0c364f1a7f3d5c88937495f9b04",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0167554a0379d177d29eb1775e41e50b955853db"
        },
        "date": 1748585349047,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138497622,
            "unit": "ns/op\t 1593407 B/op\t   28317 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138497622,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1593407,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28317,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.66,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "966556731 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.66,
            "unit": "ns/op",
            "extra": "966556731 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "966556731 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "966556731 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1c9e28bc7543143a77e9b7e21e28a9d57f984b62",
          "message": "Feat: Replace the internal/oss module with dify-cloud-kit (#317)\n\n* replace internal oss with dify-cloud-kit\n\n* remove validate\n\n* fix tests\n\n* fix tests",
          "timestamp": "2025-05-30T16:44:59+08:00",
          "tree_id": "095c00450e2febc83bbc2bce5a7577fd76ee47da",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1c9e28bc7543143a77e9b7e21e28a9d57f984b62"
        },
        "date": 1748594937686,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139415957,
            "unit": "ns/op\t 1591451 B/op\t   28315 allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139415957,
            "unit": "ns/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591451,
            "unit": "B/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28315,
            "unit": "allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.48,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981895969 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.48,
            "unit": "ns/op",
            "extra": "981895969 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981895969 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981895969 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8914412d9a55dcc55f8130da85d9318617d222a",
          "message": "fix: support serverless plugin management with execution timeout (#318)\n\n- Added `pluginMaxExecutionTimeout` to `PluginManager` for configurable execution limits.\n- Updated `ServerlessPluginRuntime` to utilize the new timeout setting in HTTP requests.\n- Refactored AWSPluginRuntime references to ServerlessPluginRuntime for consistency across the codebase.",
          "timestamp": "2025-05-30T18:08:24+08:00",
          "tree_id": "f78751f1ff86f08c5fdcfe21c384901d64a85ac6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f8914412d9a55dcc55f8130da85d9318617d222a"
        },
        "date": 1748599875538,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141204710,
            "unit": "ns/op\t 1591796 B/op\t   28315 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141204710,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591796,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28315,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.84,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "977488501 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.84,
            "unit": "ns/op",
            "extra": "977488501 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "977488501 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "977488501 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "052cd0c410873ac879f5f59119b545d2fff2f7d6",
          "message": "fix: remove redundant Content-Type header for payloadReader in HTTP request builder (#320)",
          "timestamp": "2025-05-30T18:49:19+08:00",
          "tree_id": "6a93c6b738ee129831471002e494902fdbc107d9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/052cd0c410873ac879f5f59119b545d2fff2f7d6"
        },
        "date": 1748602334305,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142701271,
            "unit": "ns/op\t 1591773 B/op\t   28315 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142701271,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591773,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28315,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.31,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "993598309 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.31,
            "unit": "ns/op",
            "extra": "993598309 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "993598309 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "993598309 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zhanluxianshen@163.com",
            "name": "湛露先生",
            "username": "zhanluxianshen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5573e1fbd11b322f3903d80949f8e1f88a0b5d8b",
          "message": "Fix env read bug for GCS_CREDENTIALS. (#324)",
          "timestamp": "2025-06-02T09:03:30+08:00",
          "tree_id": "03f3742c5dfa4acdddcd2feb197dcb193d37b10d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5573e1fbd11b322f3903d80949f8e1f88a0b5d8b"
        },
        "date": 1748826387293,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140945358,
            "unit": "ns/op\t 1591875 B/op\t   28315 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140945358,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591875,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28315,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.18,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "996693678 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.18,
            "unit": "ns/op",
            "extra": "996693678 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "996693678 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "996693678 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zhanluxianshen@163.com",
            "name": "湛露先生",
            "username": "zhanluxianshen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "412084b1d88b0ff02499f352168759dc1971336b",
          "message": "fix build error, go.mod upgrade for github.com/panjf2000/ants/v2 (#323)\n\nSigned-off-by: zhanluxianshen <zhanluxianshen@163.com>",
          "timestamp": "2025-06-03T16:17:11+08:00",
          "tree_id": "02d507d3f8ec3cabeeff31577ec839a2af9f48b6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/412084b1d88b0ff02499f352168759dc1971336b"
        },
        "date": 1748938868875,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140576860,
            "unit": "ns/op\t 1591904 B/op\t   28316 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140576860,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591904,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.43,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "982514518 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.43,
            "unit": "ns/op",
            "extra": "982514518 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "982514518 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "982514518 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f8072c9823999d40f902ac8def85f1fa079d9c2",
          "message": "Chore/unify configurations (#319)\n\n* refactor: update PluginManager to use configuration for various configurations\n\n- Replaced hardcoded values in PluginManager methods with values from the configuration.\n- Updated serverless plugin launch timeout and working paths to utilize the new configuration structure.\n- Enhanced local plugin runtime initialization to pull settings from the configuration, improving maintainability and flexibility.\n\n* refactor: clean up PluginManager by removing unused fields and updating platform check\n\n- Removed commented-out fields from PluginManager to enhance code clarity.\n- Updated platform check to utilize the configuration structure instead of a direct field reference, improving maintainability.",
          "timestamp": "2025-06-04T20:18:13+08:00",
          "tree_id": "671f26ca39ce507c73db61b3c13add5652c3ccf4",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5f8072c9823999d40f902ac8def85f1fa079d9c2"
        },
        "date": 1749039663025,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138256186,
            "unit": "ns/op\t 1592000 B/op\t   28316 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138256186,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1592000,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.32,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "973795165 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.32,
            "unit": "ns/op",
            "extra": "973795165 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "973795165 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "973795165 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "novice12185727@gmail.com",
            "name": "Novice",
            "username": "Nov1c444"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c9458cf2f2ee09ce1c8d3e5bebc1dc30ee82703",
          "message": "Merge pull request #325 from Nov1c444/feat/add-meta\n\nfeat: agent plugin add meta version",
          "timestamp": "2025-06-05T09:44:25+08:00",
          "tree_id": "d7e03e8a1f98563481092f3a2456c188d93b5d6f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/8c9458cf2f2ee09ce1c8d3e5bebc1dc30ee82703"
        },
        "date": 1749088032247,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 143526352,
            "unit": "ns/op\t 1592176 B/op\t   28316 allocs/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 143526352,
            "unit": "ns/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1592176,
            "unit": "B/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.25,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "957185995 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.25,
            "unit": "ns/op",
            "extra": "957185995 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "957185995 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "957185995 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6873c3f60005cc448ec05b489157ccfe4d1e1427",
          "message": "bump dify-cloud-kit version to 681efb7762a4 (#339)",
          "timestamp": "2025-06-10T16:48:00+08:00",
          "tree_id": "23a3ff7557426aafa7a416401e8e9d5680f3fcf9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6873c3f60005cc448ec05b489157ccfe4d1e1427"
        },
        "date": 1749545510459,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142693944,
            "unit": "ns/op\t 1591775 B/op\t   28316 allocs/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142693944,
            "unit": "ns/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591775,
            "unit": "B/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.25,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "997863291 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.25,
            "unit": "ns/op",
            "extra": "997863291 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "997863291 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "997863291 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7c1e46f643dc38a105a9ab3c90e73f8489daee1d",
          "message": "add serverless runtime interface docs  (#338)\n\n* add sri docs\n\n* add refer to readme\n\n* format readme",
          "timestamp": "2025-06-10T16:48:09+08:00",
          "tree_id": "602b9a9a40704f059c6d59df1b29ec61ee15d767",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7c1e46f643dc38a105a9ab3c90e73f8489daee1d"
        },
        "date": 1749545525285,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 143516694,
            "unit": "ns/op\t 1591802 B/op\t   28316 allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 143516694,
            "unit": "ns/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591802,
            "unit": "B/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.79,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "971143624 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.79,
            "unit": "ns/op",
            "extra": "971143624 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "971143624 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "971143624 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "debb3744c0fbb424b743977ce63193d9c1ad1b2f",
          "message": "add USE_AWS_S3 args avoid ambiguity. (#340)",
          "timestamp": "2025-06-11T14:32:53+08:00",
          "tree_id": "e92f9c0e14d2bf991a84d3437c39a291fe7f8471",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/debb3744c0fbb424b743977ce63193d9c1ad1b2f"
        },
        "date": 1749623806574,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141414359,
            "unit": "ns/op\t 1591409 B/op\t   28316 allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141414359,
            "unit": "ns/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591409,
            "unit": "B/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.71,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "969567933 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.71,
            "unit": "ns/op",
            "extra": "969567933 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "969567933 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "969567933 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac6441746d26d3e0c3a0e75800ea51639296859c",
          "message": "feat: add length-prefixed HTTP chunking functionality (#341)\n\n- Introduced new constants for HTTP option types to improve code readability and maintainability.\n- Updated existing HTTP option functions to utilize the new constants.\n- Implemented line-based and length-prefixed chunking methods for improved data processing in HTTP requests.\n- Added comprehensive tests for chunking functionality to ensure reliability and correctness.",
          "timestamp": "2025-06-11T14:45:21+08:00",
          "tree_id": "e6824205a9319b943715dce540f66b7f3ef3daf5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ac6441746d26d3e0c3a0e75800ea51639296859c"
        },
        "date": 1749624495841,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 143563458,
            "unit": "ns/op\t 1591914 B/op\t   28316 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 143563458,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591914,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.36,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "991475038 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.36,
            "unit": "ns/op",
            "extra": "991475038 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "991475038 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "991475038 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e260eedf4f07b81a47f79228604a88d58b4da2d",
          "message": "refactor: using length-prefixed chunking for Backwards invocations (#342)\n\n- Adjusted the header byte manipulation in chunking functions to correctly use the first four bytes for data length.\n- Modified the HTTP request streaming function to include the length-prefixed option for improved data handling.",
          "timestamp": "2025-06-11T16:01:53+08:00",
          "tree_id": "15aa4eb112025f3d803074e80bb22512eb94a85c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1e260eedf4f07b81a47f79228604a88d58b4da2d"
        },
        "date": 1749629088152,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137274710,
            "unit": "ns/op\t 1591120 B/op\t   28315 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137274710,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1591120,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28315,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.93,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "988449916 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.93,
            "unit": "ns/op",
            "extra": "988449916 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "988449916 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "988449916 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18e91bbb37834a0e924926d02fbab096d8b7bd0d",
          "message": "fix s3 client path style not used (#344)\n\n* bump cloud-kit version to fix #343\n\n* change env name USE_AWS_S3 to S3_USE_AWS\n\n* update s3_use_aws default value to true\n\n* update readme about the upgrade notice",
          "timestamp": "2025-06-13T15:10:21+08:00",
          "tree_id": "9f4f8621e2ca753639b5b4dfc57e0b8525b5d212",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/18e91bbb37834a0e924926d02fbab096d8b7bd0d"
        },
        "date": 1749798856382,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138662448,
            "unit": "ns/op\t 1592104 B/op\t   28316 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138662448,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1592104,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 28316,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.52,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "967655902 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.52,
            "unit": "ns/op",
            "extra": "967655902 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "967655902 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "967655902 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "guanz42@163.com",
            "name": "Nevermore",
            "username": "guanz42"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6cea2d401e1d7c08572918e5b79fa0eda6354e51",
          "message": "refactor(local_runtime): optimize listener lookup in stdioHolder (#345)\n\nDirectly fetch and invoke the listener for a given session_id instead of iterating over the entire listener map.\n\nSigned-off-by: guanz42 <guanz42@163.com>",
          "timestamp": "2025-06-16T18:31:46+08:00",
          "tree_id": "82904c1ea38ef7a89ad12183badd4c28c1ccf716",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6cea2d401e1d7c08572918e5b79fa0eda6354e51"
        },
        "date": 1750070067301,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139767604,
            "unit": "ns/op\t 1569512 B/op\t   27514 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139767604,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569512,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.88,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "988686522 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.88,
            "unit": "ns/op",
            "extra": "988686522 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "988686522 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "988686522 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "nghuutho74@gmail.com",
            "name": "Rhys",
            "username": "nht1206"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d1e2aba0e7014a9c001969fa82623a4f571dc6e",
          "message": "fix: skip waiting if error occured (#337)\n\n* fix: skip waiting if error occured\n\n* Update internal/core/plugin_manager/watcher.go\n\nCo-authored-by: Rhys <nghuutho74@gmail.com>\n\n* fix: handle nil error channels in plugin manager\n\n---------\n\nCo-authored-by: Yeuoly <45712896+Yeuoly@users.noreply.github.com>\nCo-authored-by: Yeuoly <admin@srmxy.cn>",
          "timestamp": "2025-06-16T19:15:15+08:00",
          "tree_id": "af7e5b516702df49c17b71fa9a8c07479a47e8f1",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3d1e2aba0e7014a9c001969fa82623a4f571dc6e"
        },
        "date": 1750072684893,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141008034,
            "unit": "ns/op\t 1569164 B/op\t   27514 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141008034,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569164,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.18,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "976018207 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.18,
            "unit": "ns/op",
            "extra": "976018207 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "976018207 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "976018207 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dfc9622e9117a372f4e8f7de4fed39761ab82cbc",
          "message": "feat(db): enhance database configuration with charset and extras support (#347)\n\n- Updated .env.example to include DB_EXTRAS and DB_CHARSET variables.\n- Refactored InitPluginDB functions for PostgreSQL and MySQL to accept a configuration struct, allowing for more flexible database connection settings.\n- Adjusted connection pool settings to utilize new configuration options for charset and extras.\n\nThis change improves the configurability of database connections and prepares the codebase for future enhancements.",
          "timestamp": "2025-06-18T12:08:56+08:00",
          "tree_id": "d57b51968d946b517eadf549a162b6dd1ee1ce77",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/dfc9622e9117a372f4e8f7de4fed39761ab82cbc"
        },
        "date": 1750219906139,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140116664,
            "unit": "ns/op\t 1569247 B/op\t   27514 allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140116664,
            "unit": "ns/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569247,
            "unit": "B/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.52,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "961885954 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.52,
            "unit": "ns/op",
            "extra": "961885954 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "961885954 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "961885954 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6c8fae9c7a81deeb6e8eff12eedb01383489862",
          "message": "feat: add decode plugin from identifier endpoint (#349)\n\n* feat: add decode plugin from identifier endpoint\n\n- Introduced a new endpoint to decode a plugin from a unique identifier.\n- Implemented the DecodePluginFromIdentifier function to handle decoding and verification of plugin signatures.\n- Updated the HTTP server routes to include the new decode endpoint.\n\n* refactor: update decode plugin endpoint path\n\n- Moved the decode plugin from identifier endpoint to a new path for better organization.\n- Updated the HTTP server routes accordingly to reflect the new endpoint structure.",
          "timestamp": "2025-06-18T16:01:15+08:00",
          "tree_id": "093c544dd2a09775b758457aaf57db72271d102f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a6c8fae9c7a81deeb6e8eff12eedb01383489862"
        },
        "date": 1750233841697,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139248827,
            "unit": "ns/op\t 1569166 B/op\t   27513 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139248827,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569166,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27513,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.98,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.98,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "364776488@qq.com",
            "name": "Ganondorf",
            "username": "ZombieBlue"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff875c7e7a63e91315413b2fb1f97a83725a0a15",
          "message": "Split REMOTE_INSTALL_ADDRESS into HOST and PORT in .env.example to align with the official docs (#356)\n\nCo-authored-by: lizb <lizb@sugon.com>",
          "timestamp": "2025-06-20T10:33:28+08:00",
          "tree_id": "090006e02bfad4d15740cb3e2916453e5c023654",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ff875c7e7a63e91315413b2fb1f97a83725a0a15"
        },
        "date": 1750387039494,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140961343,
            "unit": "ns/op\t 1569499 B/op\t   27514 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140961343,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569499,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.2,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "988069286 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.2,
            "unit": "ns/op",
            "extra": "988069286 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "988069286 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "988069286 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tsonglew@gmail.com",
            "name": "Tsonglew",
            "username": "tsonglew"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "166609f3f6a4f67f4fc74f411acdc237ec29093c",
          "message": "fix: launch error when using redis sentinel (#352)",
          "timestamp": "2025-06-23T16:51:22+08:00",
          "tree_id": "3bba7170ade46e21e540b67a1880f22328c1abc4",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/166609f3f6a4f67f4fc74f411acdc237ec29093c"
        },
        "date": 1750668907792,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139252092,
            "unit": "ns/op\t 1569375 B/op\t   27514 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139252092,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569375,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.67,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "969203689 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.67,
            "unit": "ns/op",
            "extra": "969203689 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "969203689 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "969203689 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae2658dd43ccad8dafd24ca0ba6ef0bedfdf1be1",
          "message": "refactor(plugin_manager): remove first logging of local plugin launch (#357)",
          "timestamp": "2025-06-24T13:17:19+08:00",
          "tree_id": "81b37c1a6b85410c6aefa5cc03c459b0f3f1c1b9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ae2658dd43ccad8dafd24ca0ba6ef0bedfdf1be1"
        },
        "date": 1750742474090,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 144121750,
            "unit": "ns/op\t 1569379 B/op\t   27514 allocs/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 144121750,
            "unit": "ns/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569379,
            "unit": "B/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.78,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "968670078 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.78,
            "unit": "ns/op",
            "extra": "968670078 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "968670078 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "968670078 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9c6bbc687f98426a2c599e3d80e7811ec4a1eec1",
          "message": "refactor: extract DSN construction to buildDSN for better reuse and readability (#360)",
          "timestamp": "2025-06-25T14:15:47+08:00",
          "tree_id": "5bcadff2de24f2d7172af8c40141a38f4ba7a668",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9c6bbc687f98426a2c599e3d80e7811ec4a1eec1"
        },
        "date": 1750832377800,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141446819,
            "unit": "ns/op\t 1569184 B/op\t   27514 allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141446819,
            "unit": "ns/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569184,
            "unit": "B/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.25,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "987138574 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.25,
            "unit": "ns/op",
            "extra": "987138574 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "987138574 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "987138574 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kinoooolu@gmail.com",
            "name": "kinoooolu",
            "username": "kinoooolu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f096900e620b0cd623fb4a45b544f4b91453d965",
          "message": "fix:response data will be discard if tool/llm response buffer overflow (#362)\n\nCo-authored-by: kino.lu <kino.lu@vipshop.com>",
          "timestamp": "2025-06-26T11:44:41+08:00",
          "tree_id": "12abc394b7d696ede3a2ca0a52acbb3e72cebaf3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f096900e620b0cd623fb4a45b544f4b91453d965"
        },
        "date": 1750909720819,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139208098,
            "unit": "ns/op\t 1569432 B/op\t   27514 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139208098,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569432,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.01,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.01,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bb6406894111a071bee0ff8d1d0124fc3037b86",
          "message": "test(stream): add delay in TestStreamCloseBlockingWrite to ensure blocking write completion (#365)",
          "timestamp": "2025-06-26T11:54:54+08:00",
          "tree_id": "850e92f9c37e2b9f3b6307c17bb5b2a81e7f9d10",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7bb6406894111a071bee0ff8d1d0124fc3037b86"
        },
        "date": 1750910326680,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139759057,
            "unit": "ns/op\t 1569587 B/op\t   27514 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139759057,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569587,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.57,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "970923838 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.57,
            "unit": "ns/op",
            "extra": "970923838 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "970923838 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "970923838 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f80d8a8946e6ab7b7b3149aab123a3d2cd2d5638",
          "message": "feat: add pull request template for improved contribution guidelines (#366)\n\n- Introduced a new pull request template to standardize contributions.\n- The template includes sections for description, type of change, essential checklist, and additional information to assist reviewers.",
          "timestamp": "2025-06-26T12:09:55+08:00",
          "tree_id": "68f56717e6031ad4ba748768b55ef8b06c77cf26",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f80d8a8946e6ab7b7b3149aab123a3d2cd2d5638"
        },
        "date": 1750911162063,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141236840,
            "unit": "ns/op\t 1569511 B/op\t   27514 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141236840,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569511,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.87,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "954974404 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.87,
            "unit": "ns/op",
            "extra": "954974404 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "954974404 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "954974404 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jingfelix@outlook.com",
            "name": "Tianyi Jing",
            "username": "jingfelix"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af3fec6f327df8192fbfd7ce52b7b8406400a7d2",
          "message": "fix: prevent duplicate packaging (#367)\n\nfixes: https://github.com/langgenius/dify-plugins/issues/612\nfixes: https://github.com/langgenius/dify-plugins/issues/234\n\nSigned-off-by: jingfelix <jingfelix@outlook.com>",
          "timestamp": "2025-06-26T17:45:59+08:00",
          "tree_id": "c61870b8a93b5e5df3486ad6643a29f817a9ced9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/af3fec6f327df8192fbfd7ce52b7b8406400a7d2"
        },
        "date": 1750931322974,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137632589,
            "unit": "ns/op\t 1569203 B/op\t   27514 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137632589,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569203,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.27,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "984038859 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.27,
            "unit": "ns/op",
            "extra": "984038859 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "984038859 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "984038859 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a70d808dd0e8e900d81cb97e0f49254c81711698",
          "message": "feat(dynamic_select): implement dynamic parameter fetching functionality (#358)\n\n* feat(dynamic_select): implement dynamic parameter fetching functionality\n\n- Added FetchDynamicParameterOptions function to handle dynamic parameter selection.\n- Introduced new access type and action for dynamic select in access_types.\n- Updated HTTP server routes to include the new endpoint for fetching dynamic parameters.\n- Created necessary service and controller files for dynamic select operations.\n\n* refactor(access_types): rename dynamic select access type to dynamic parameter\n\n- Updated access type constants to reflect the change from PLUGIN_ACCESS_TYPE_DYNAMIC_SELECT to PLUGIN_ACCESS_TYPE_DYNAMIC_PARAMETER.\n- Adjusted related references in the PluginDispatchers and FetchDynamicParameterOptions function to maintain consistency.",
          "timestamp": "2025-06-27T19:24:59+08:00",
          "tree_id": "1243ad7e37c254e947b195ece9930dd463866a2b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a70d808dd0e8e900d81cb97e0f49254c81711698"
        },
        "date": 1751023665674,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141363169,
            "unit": "ns/op\t 1569560 B/op\t   27514 allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141363169,
            "unit": "ns/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569560,
            "unit": "B/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.63,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "984541032 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.63,
            "unit": "ns/op",
            "extra": "984541032 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "984541032 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "984541032 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "63482+defstream@users.noreply.github.com",
            "name": "@defstream",
            "username": "defstream"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a7848b3aea334615514bbaa5f7455c452f73cf1",
          "message": "Update README.md (#372)",
          "timestamp": "2025-06-28T12:31:57+08:00",
          "tree_id": "299f602726cb6bc67b574066fd4d5e6228fa8606",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7a7848b3aea334615514bbaa5f7455c452f73cf1"
        },
        "date": 1751085287144,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140821066,
            "unit": "ns/op\t 1569241 B/op\t   27514 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140821066,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569241,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.26,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "977814086 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.26,
            "unit": "ns/op",
            "extra": "977814086 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "977814086 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "977814086 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d6fb3892e4be0682f65bc4f6bc9247d87a4d3dd",
          "message": "feat: add InvokeLLMWithStructuredOutput functionality (#369)\n\n* feat: add InvokeLLMWithStructuredOutput functionality\n\n- Introduced a new method InvokeLLMWithStructuredOutput to the BackwardsInvocation interface for handling structured output requests.\n- Added corresponding request and response types to support structured output.\n- Implemented the method in both RealBackwardsInvocation and MockedDifyInvocation for testing purposes.\n- Updated permission handling and task execution for the new structured output invocation type.\n\nThis enhancement allows for more flexible and detailed responses from the LLM, improving the overall functionality of the invocation system.\n\n* refactor: enhance LLMResultChunkWithStructuredOutput structure\n\n- Updated the LLMResultChunkWithStructuredOutput type to include additional fields: Model, SystemFingerprint, and Delta.\n- Added comments to clarify the reasoning behind the structure and the use of type embedding for JSON marshaling.\n\nThis change improves the clarity and functionality of the LLMResultChunkWithStructuredOutput type, ensuring proper JSON serialization.\n\n* refactor: streamline LLMResultChunk construction in InvokeLLMWithStructuredOutput\n\n- Simplified the construction of LLMResultChunk and LLMResultChunkWithStructuredOutput by removing unnecessary type embedding.\n- Enhanced readability and maintainability of the code while preserving functionality.\n\nThis change contributes to cleaner code and improved clarity in the handling of structured output responses.",
          "timestamp": "2025-06-30T12:07:46+08:00",
          "tree_id": "32821ebca5412671e0c60776f0a631b64b9d3bb8",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6d6fb3892e4be0682f65bc4f6bc9247d87a4d3dd"
        },
        "date": 1751256645263,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 143013429,
            "unit": "ns/op\t 1569222 B/op\t   27514 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 143013429,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569222,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.11,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "974131809 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.11,
            "unit": "ns/op",
            "extra": "974131809 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "974131809 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "974131809 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "akikevinsama@gmail.com",
            "name": "AkisAya",
            "username": "AkisAya"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "412589f94afa619ed95e1e3ef44ea1a4208693b9",
          "message": "skip error plugin names (#381)",
          "timestamp": "2025-07-03T23:43:03+08:00",
          "tree_id": "6ca4e12bc322ebbcc739f78acb7a3845bfbaf1a8",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/412589f94afa619ed95e1e3ef44ea1a4208693b9"
        },
        "date": 1751557609120,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140332957,
            "unit": "ns/op\t 1569972 B/op\t   27514 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140332957,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569972,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.3,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981172118 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.3,
            "unit": "ns/op",
            "extra": "981172118 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981172118 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981172118 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56fcd686e122c6fded53f45ab73598d58d267368",
          "message": "feat: add active request tracking to health check and dispatch routes (#384)\n\n- Implemented middleware to track active requests and active dispatch requests using atomic counters.\n- Updated health check response to include counts of active requests and active dispatch requests.\n- Integrated the new middleware into the HTTP server and plugin dispatch group for improved monitoring.",
          "timestamp": "2025-07-04T19:56:42+08:00",
          "tree_id": "dfc6aa00b0f98c5646a9c550c6896ef0d3918511",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/56fcd686e122c6fded53f45ab73598d58d267368"
        },
        "date": 1751630429697,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141911834,
            "unit": "ns/op\t 1569709 B/op\t   27514 allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141911834,
            "unit": "ns/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569709,
            "unit": "B/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.03,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "958459635 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.03,
            "unit": "ns/op",
            "extra": "958459635 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "958459635 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "958459635 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "37723456+Blackoutta@users.noreply.github.com",
            "name": "Blackoutta",
            "username": "Blackoutta"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18d4151883a4e1d0bf10f5ec0918c0853a67bda6",
          "message": "optimize: skip sleep for remote plugin runtime during restart, making the debugging experience smoother (#387)",
          "timestamp": "2025-07-07T18:17:02+08:00",
          "tree_id": "163cef4a859c77f3bfe44e38d014a5c864aaa174",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/18d4151883a4e1d0bf10f5ec0918c0853a67bda6"
        },
        "date": 1751883656563,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139210708,
            "unit": "ns/op\t 1569835 B/op\t   27514 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139210708,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569835,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.33,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "962009116 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.33,
            "unit": "ns/op",
            "extra": "962009116 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "962009116 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "962009116 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b97cce716751cc1185273657c87037dad51e4692",
          "message": "enhance(cli/icon): add multiple categories default plugin icons (#388)\n\n* feat: add support for dark icon\n\n- Introduced IconDark field in PluginDeclaration and related structures to support dark mode icons.\n- Updated the installation process to handle dark icons.\n- Enhanced asset validation to check for the presence of dark icons.\n\nThis change improves the visual consistency of plugins in dark mode environments.\n\n* enhance(cli/icon): add plugin icon support with multiple categories\n\n- Added support for light and dark icons for various plugin categories including agent, datasource, extension, model, tool, and trigger.\n- Replaced the previous single icon implementation with a structured map for better organization and retrieval of icons based on category and theme.\n- Removed the old Python icon file to streamline asset management.\n\nThis update improves the visual representation of plugins across different themes, enhancing user experience.\n\n* change icons\n\n* fix\n\n* fix\n\n* comments",
          "timestamp": "2025-07-08T12:48:48+08:00",
          "tree_id": "e45414b4afe26508e4bded8f56fc4bbcbd54210d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b97cce716751cc1185273657c87037dad51e4692"
        },
        "date": 1751950361118,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139991344,
            "unit": "ns/op\t 1569968 B/op\t   27514 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139991344,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569968,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.93,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "973384834 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.93,
            "unit": "ns/op",
            "extra": "973384834 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "973384834 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "973384834 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "454690042@qq.com",
            "name": "homejim",
            "username": "homejim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ae762ba1146695653c18e5534a186d710949e8e",
          "message": "feat(plugin_manager): optimize local plugin startup with concurrency (#375)\n\n* feat(plugin_manager): optimize local plugin startup with concurrent control\n\n- Add semaphore-based concurrency control for plugin launches\n- Implement parallel plugin startup using goroutines\n- Optimize error handling to prevent goroutine blocking\n- Add concurrency metrics logging\n\nNote: handleNewLocalPlugins now accepts config parameter with default concurrency limit\n\n* feat(plugin_manager): make local plugin launching concurrency configurable\n\n* fix(plugin_manager): optimize comment and error handling\n\n- Updated comments to clarify the concurrent plugin launching configuration.\n- Added a nil check for the error channel during plugin startup to improve code robustness.\n\n* refactor(plugin_manager): refactor plugin startup logic\n\n- Remove the semaphore mechanism and switch to using routine.Submit for concurrency management\n\n* fix(plugin_manager): Optimize plugin startup logs and concurrency control\n\n- Added log output for maximum concurrency when starting local plugins\n- Implemented a channel-based concurrency control mechanism to ensure limits are not exceeded\n- Fixed closure variable capture issue to prevent incorrect plugin information\n- Improved error handling to avoid deadlocks during startup\n\n* fix(plugin_manager): simplify error channel handling and semaphore release logic\n\n---------\n\nCo-authored-by: jim02.he <jim02.he@vipshop.com>",
          "timestamp": "2025-07-08T19:09:31+08:00",
          "tree_id": "bd5010065a49c23813ade3b5f01f50b354918933",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6ae762ba1146695653c18e5534a186d710949e8e"
        },
        "date": 1751973205252,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140443350,
            "unit": "ns/op\t 1569418 B/op\t   27514 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140443350,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569418,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.85,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "965073944 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.85,
            "unit": "ns/op",
            "extra": "965073944 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "965073944 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "965073944 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bc3b7565e89dc52e75cf0650582a9df040ebfd4",
          "message": "feat(plugin_manager): enhance asset remapping for icons (#392)\n\n- Refactored the RemapAssets function to streamline the remapping of icon fields for both models and tools, including support for dark mode icons.\n- Introduced new fields IconSmallDark and IconLargeDark in the ModelProviderDeclaration and added IconDark in ToolProviderIdentity to accommodate dark mode assets.\n- Improved error handling during the remapping process for better clarity and maintainability.",
          "timestamp": "2025-07-09T17:02:57+08:00",
          "tree_id": "351bb1d9c09515f8ef242bc9aa2244a8749181e3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7bc3b7565e89dc52e75cf0650582a9df040ebfd4"
        },
        "date": 1752052015108,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141015552,
            "unit": "ns/op\t 1569267 B/op\t   27514 allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141015552,
            "unit": "ns/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569267,
            "unit": "B/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "243 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.74,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "963478232 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.74,
            "unit": "ns/op",
            "extra": "963478232 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "963478232 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "963478232 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "33c023b37507cfc9f179d4bffbaebf70b7a00664",
          "message": "refactor(plugin_manager): enhance HTTP client timeout handling in ser… (#385)\n\n* refactor(plugin_manager): enhance HTTP client timeout handling in serverless runtime with DialContext\n\n- Updated the HTTP client in the ServerlessPluginRuntime to use a context-aware DialContext for better timeout management.\n- Removed the write timeout option from the HTTP request builder, streamlining the request handling process.\n- Improved connection handling by setting write deadlines based on the PluginMaxExecutionTimeout.\n\nThis change enhances the reliability of network operations within the serverless runtime environment.\n\n* refactor(plugin_manager): remove write deadline setting in serverless runtime connection initialization\n\n- Eliminated the write deadline setting from the connection initialization in the ServerlessPluginRuntime.\n- This change simplifies the connection handling process and aligns with the recent enhancements to timeout management.\n\nThis update contributes to a more streamlined and efficient network operation within the serverless environment.\n\n* refactor(plugin_manager): adjust HTTP client timeout settings in serverless runtime\n\n- Modified the HTTP client configuration in the ServerlessPluginRuntime to set the TLS handshake timeout based on PluginMaxExecutionTimeout.\n- Retained the IdleConnTimeout setting to ensure consistent connection management.\n\nThis update improves the timeout handling for secure connections, enhancing overall network reliability in the serverless environment.",
          "timestamp": "2025-07-09T17:43:24+08:00",
          "tree_id": "62d581add1436cd66db05defd32b43c3633f7197",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/33c023b37507cfc9f179d4bffbaebf70b7a00664"
        },
        "date": 1752054440048,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139927545,
            "unit": "ns/op\t 1568897 B/op\t   27514 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139927545,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1568897,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27514,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.55,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "955520791 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.55,
            "unit": "ns/op",
            "extra": "955520791 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "955520791 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "955520791 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xh001x@hotmail.com",
            "name": "Maries",
            "username": "Mairuis"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0414b30e66f33138da75dc4649ef965f7e7a135",
          "message": "0.2.0 (#402)\n\n* feat(oauth): add RedirectURI field to OAuth request structures\n\n* feat(oauth): update OAuthSchema validation\n\n* feat: add Context field to request and session structures\n\n* feat: add CredentialType field to Credentials and InvokeToolRequest structures\n\n* fix: handle unhandled default case in basic_type.go\n\n* feat: add support for build branches in build-push.yml",
          "timestamp": "2025-07-17T16:28:43+08:00",
          "tree_id": "6cde80a358d9c658662bfe3bd9bee06af1c559a7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a0414b30e66f33138da75dc4649ef965f7e7a135"
        },
        "date": 1752741147394,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139158591,
            "unit": "ns/op\t 1569606 B/op\t   27524 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139158591,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569606,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27524,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.51,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "950798575 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.51,
            "unit": "ns/op",
            "extra": "950798575 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "950798575 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "950798575 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xh001x@hotmail.com",
            "name": "Maries",
            "username": "Mairuis"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3b0a8679f4461185bbc0f5b5710159500b7f8a8c",
          "message": "feat/tool oauth cli template (#407)\n\n* feat(cli): update OAuth handling and requirements for dify_plugin\n\n* feat(oauth): update OAuth support and adjust dify_plugin version constraints",
          "timestamp": "2025-07-21T15:37:13+08:00",
          "tree_id": "6a0f601078237088c65d0db97c96fdde7f5ebd8d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3b0a8679f4461185bbc0f5b5710159500b7f8a8c"
        },
        "date": 1753083664913,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140257900,
            "unit": "ns/op\t 1570254 B/op\t   27524 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140257900,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1570254,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27524,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.66,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981566634 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.66,
            "unit": "ns/op",
            "extra": "981566634 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981566634 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981566634 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f463e32f6e1a609f64c0eb49f23b3187055cfdd",
          "message": "feat(plugin_decoder): add support for internationalized readme files (#393)\n\n* feat(plugin_decoder): add support for internationalized readme files\n\n- Introduced the AvailableI18nReadme method in the PluginDecoder interface to retrieve available readme files in multiple languages.\n- Implemented the method in FSPluginDecoder and ZipPluginDecoder to read localized readme files from the filesystem and zip archives.\n- Enhanced UnixPluginDecoder to handle readme files in a structured manner, including support for reading from a dedicated \"readme\" directory.\n- Added unit tests to verify the functionality of the AvailableI18nReadme method and ensure correct retrieval of localized readme content.\n\n* feat(plugin): add support for multilingual README generation\n\n- Introduced functionality to create README files in multiple languages (Simplified Chinese, Japanese, Portuguese) based on user selection.\n- Enhanced the profile management to include options for enabling internationalized README and selecting languages.\n- Added new language choice structure to manage language options and their selection state.\n- Implemented rendering and writing of language-specific README files during plugin creation.\n- Included new README template files for each supported language.\n\n* feat(plugin): add README command and list functionality\n\n- Introduced a new `readme` command to the plugin CLI for managing README files.\n- Added `list` subcommand to display available README languages for a specified plugin path.\n- Implemented functionality to read and list supported README languages in a tabular format.\n- Enhanced error handling for plugin file reading and decoding processes.",
          "timestamp": "2025-07-21T16:02:26+08:00",
          "tree_id": "7c98741d6e8893dd6b6c535348593616f7fbe76b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7f463e32f6e1a609f64c0eb49f23b3187055cfdd"
        },
        "date": 1753085184731,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137919768,
            "unit": "ns/op\t 1569586 B/op\t   27524 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137919768,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569586,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27524,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.41,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981902931 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.41,
            "unit": "ns/op",
            "extra": "981902931 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981902931 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981902931 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bace3bfb580f845f3bbe690d84cda5232a33b3ef",
          "message": "feat(oauth): implement refresh credentials functionality (#408)\n\n* feat(oauth): implement refresh credentials functionality\n\n- Added RefreshCredentials endpoint to handle OAuth credential refresh requests.\n- Introduced RequestOAuthRefreshCredentials structure for request validation.\n- Updated access types and actions to include refresh credentials.\n- Enhanced server routing and controller logic to support the new functionality.\n- Updated OAuth entities to include expiration handling for refreshed credentials.\n\n* feat(oauth): add metadata field to OAuthGetCredentialsResult\n\n---------\n\nCo-authored-by: Harry <xh001x@hotmail.com>",
          "timestamp": "2025-07-23T13:11:36+08:00",
          "tree_id": "480f3aad74cae0b665785c581a281665c0e17e5b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/bace3bfb580f845f3bbe690d84cda5232a33b3ef"
        },
        "date": 1753247736699,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142665650,
            "unit": "ns/op\t 1569593 B/op\t   27524 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142665650,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569593,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27524,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.48,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "964223156 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.48,
            "unit": "ns/op",
            "extra": "964223156 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "964223156 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "964223156 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9234aed47984997aa4296207602ee507e4981e31",
          "message": "chore(deps): bump github.com/go-jose/go-jose/v4 from 4.0.4 to 4.0.5 (#409)\n\nBumps [github.com/go-jose/go-jose/v4](https://github.com/go-jose/go-jose) from 4.0.4 to 4.0.5.\n- [Release notes](https://github.com/go-jose/go-jose/releases)\n- [Commits](https://github.com/go-jose/go-jose/compare/v4.0.4...v4.0.5)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/go-jose/go-jose/v4\n  dependency-version: 4.0.5\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-23T13:51:27+08:00",
          "tree_id": "82cc74c96889468da6d8ad8fa58dabc710edfbe0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9234aed47984997aa4296207602ee507e4981e31"
        },
        "date": 1753250135096,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142824539,
            "unit": "ns/op\t 1570179 B/op\t   27524 allocs/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142824539,
            "unit": "ns/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1570179,
            "unit": "B/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27524,
            "unit": "allocs/op",
            "extra": "240 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.96,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "972268657 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.96,
            "unit": "ns/op",
            "extra": "972268657 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "972268657 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "972268657 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80389be55b8b703e07505bbde2dd7154a45802d3",
          "message": "chore(deps): update go-git and golang.org/x/tools dependencies (#410)\n\n- Updated github.com/go-git/go-git from v4.7.0 to v5.16.2.\n- Bumped golang.org/x/tools from v0.22.0 to v0.35.0.\n- Added indirect dependencies for github.com/go-git/gcfg and github.com/go-git/go-billy.\n- Updated various indirect dependencies including golang.org/x/net, golang.org/x/sys, and golang.org/x/text.",
          "timestamp": "2025-07-23T16:22:48+08:00",
          "tree_id": "95b05cfa203f89e30b35430d79710130039673df",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/80389be55b8b703e07505bbde2dd7154a45802d3"
        },
        "date": 1753259206328,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140160859,
            "unit": "ns/op\t 1569775 B/op\t   27524 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140160859,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569775,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27524,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.02,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "993541242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.02,
            "unit": "ns/op",
            "extra": "993541242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "993541242 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "993541242 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "178e7649ba98f58721db13c9c217707b1281a397",
          "message": "fix(env): update REMOTE_INSTALL_URL format in .env.example (#412)\n\n- Combined REMOTE_INSTALL_URL and REMOTE_INSTALL_PORT into a single line for clarity.\n- This change improves the configuration format for easier understanding and usage.",
          "timestamp": "2025-07-23T18:21:42+08:00",
          "tree_id": "3d3219536253e764c361b2f843f98405433e9494",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/178e7649ba98f58721db13c9c217707b1281a397"
        },
        "date": 1753266275496,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139686616,
            "unit": "ns/op\t 1570095 B/op\t   27524 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139686616,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1570095,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27524,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.15,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "971733394 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.15,
            "unit": "ns/op",
            "extra": "971733394 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "971733394 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "971733394 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "222ab80a6b5767327c8e529bb6c73fa56c4273e6",
          "message": "refactor(session_manager): update GetSession function to return error (#413)\n\n- Modified GetSession to return an error alongside the session, improving error handling when a session is not found.\n- Updated invocation of GetSession in AWS event handler to handle the new error return value.\n- Removed logging statements in favor of returning errors directly for better error propagation.",
          "timestamp": "2025-07-24T13:40:38+08:00",
          "tree_id": "bce30900f1221539a631b603a0b2cf00aceae10b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/222ab80a6b5767327c8e529bb6c73fa56c4273e6"
        },
        "date": 1753335806805,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 135145928,
            "unit": "ns/op\t 1569452 B/op\t   27523 allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 135145928,
            "unit": "ns/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569452,
            "unit": "B/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27523,
            "unit": "allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 35.61,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.61,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "N.Betula.Lu@gmail.com",
            "name": "Betula-L",
            "username": "Betula-L"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21015d447432f633fdf33377e5e7e8f64d635f9f",
          "message": "fix credential type (#419)",
          "timestamp": "2025-08-08T21:56:34+08:00",
          "tree_id": "869a46d8e397dff3a737b66bbbcabf157d247536",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/21015d447432f633fdf33377e5e7e8f64d635f9f"
        },
        "date": 1754661629075,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138242054,
            "unit": "ns/op\t 1569633 B/op\t   27517 allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138242054,
            "unit": "ns/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569633,
            "unit": "B/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "252 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.2,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "992552492 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.2,
            "unit": "ns/op",
            "extra": "992552492 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "992552492 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "992552492 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jingfelix@outlook.com",
            "name": "Tianyi Jing",
            "username": "jingfelix"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "526addc778122f66eeb1c614049aa29d956565ad",
          "message": "fix: add missing types of tool_parameter (#421)\n\nSigned-off-by: jingfelix <jingfelix@outlook.com>",
          "timestamp": "2025-08-23T18:52:32+08:00",
          "tree_id": "0f5685273ebbd26e51f8173026b3ac28638b7b94",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/526addc778122f66eeb1c614049aa29d956565ad"
        },
        "date": 1755946591096,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141602774,
            "unit": "ns/op\t 1569499 B/op\t   27517 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141602774,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569499,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.04,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "975150644 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.04,
            "unit": "ns/op",
            "extra": "975150644 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "975150644 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "975150644 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b286be778ea05f357a1caef27fd2fdb851e36619",
          "message": "chore: remove JSON schema validation from tool and agent services (#430)\n\n* chore: remove JSON schema validation from tool and agent services\n\n- Remove bindAgentStrategyValidator and bindToolValidator functions\n- Remove gojsonschema dependency\n- Simplify InvokeAgentStrategy by removing validation logic\n- Consolidate tool invocation into generated code\n- Remove redundant tool_service.go and related test files\n- Move InvokeTool to generated files for consistency\n\n🤖 Generated with [Claude Code](https://claude.ai/code)\n\nCo-Authored-By: Claude <noreply@anthropic.com>\n\n* fix: remove duplicated routes\n\n---------\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2025-08-26T20:36:25+08:00",
          "tree_id": "f9388f9220fb5dfbc661d06ca9a9df8ab9005cb3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b286be778ea05f357a1caef27fd2fdb851e36619"
        },
        "date": 1756211951574,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139310020,
            "unit": "ns/op\t 1569421 B/op\t   27516 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139310020,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569421,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27516,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.26,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "997509908 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.26,
            "unit": "ns/op",
            "extra": "997509908 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "997509908 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "997509908 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab7540eed990762f297f1c3b33cea847c3ed1dfd",
          "message": "Add Claude Code GitHub Workflow (#434)\n\n* \"Claude PR Assistant workflow\"\n\n* \"Claude Code Review workflow\"",
          "timestamp": "2025-08-27T14:03:59+08:00",
          "tree_id": "34248e0d9d5a3879dbef64847d2a5cea4fbb984d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ab7540eed990762f297f1c3b33cea847c3ed1dfd"
        },
        "date": 1756274813400,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 143193683,
            "unit": "ns/op\t 1569699 B/op\t   27517 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 143193683,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569699,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.84,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "971012614 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.84,
            "unit": "ns/op",
            "extra": "971012614 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "971012614 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "971012614 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "qkzsky@vip.qq.com",
            "name": "kuangzhiqiang",
            "username": "qkzsky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c03c1b3c87be79a19f8209d91d960ca61f19e07",
          "message": "fix Frequent plugin pulls (#420)\n\nCo-authored-by: kuangzhiqiang <kuangzhiqiang@xiaomi.com>",
          "timestamp": "2025-08-27T14:16:31+08:00",
          "tree_id": "d6c0a75784620d151211ae72fab34431039560a3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6c03c1b3c87be79a19f8209d91d960ca61f19e07"
        },
        "date": 1756275563914,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142165801,
            "unit": "ns/op\t 1569507 B/op\t   27516 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142165801,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569507,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27516,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.83,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "966277957 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.83,
            "unit": "ns/op",
            "extra": "966277957 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "966277957 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "966277957 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "37723456+Blackoutta@users.noreply.github.com",
            "name": "Blackoutta",
            "username": "Blackoutta"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b86f12fbaac0f70a177dd13ac5a86ae64d09db44",
          "message": "Add Redis caching to FetchPluginInstallation middleware for performance optimization (#400)\n\n* add caching to fetch plugin installation middleware\n\n* invalidate plugin inst cache after successfully upgrading or uninstalling operations\n\n* optimize: refactored cache invalidation ops from curd layer to service layer\n\n---------\n\nCo-authored-by: yangyi.hu593671 <yangyi.hu593671@seres.cn>",
          "timestamp": "2025-08-27T14:16:52+08:00",
          "tree_id": "635630d8b72d2d0bbc409bb1e845f2270bd365b8",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b86f12fbaac0f70a177dd13ac5a86ae64d09db44"
        },
        "date": 1756275575203,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138504316,
            "unit": "ns/op\t 1569367 B/op\t   27517 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138504316,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569367,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.07,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "946082406 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.07,
            "unit": "ns/op",
            "extra": "946082406 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "946082406 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "946082406 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "604da5d495eb42280077c9039dc1abbbad46a454",
          "message": "refactor: rename AWS references to Serverless in plugin daemon (#437)\n\n- Updated AWS-related types and functions to reflect Serverless terminology, including renaming `AWSTransactionHandler` to `ServerlessTransactionHandler` and `AWSTransactionWriter` to `ServerlessTransactionWriter`.\n- Adjusted error messages and comments to align with the new naming conventions.\n- Modified installation functions to use Serverless terminology for clarity and consistency across the codebase.",
          "timestamp": "2025-08-28T18:24:22+08:00",
          "tree_id": "93e7dea29a0988d46ac13dc06f749f60a12ae632",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/604da5d495eb42280077c9039dc1abbbad46a454"
        },
        "date": 1756376836560,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 136749625,
            "unit": "ns/op\t 1569755 B/op\t   27517 allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 136749625,
            "unit": "ns/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569755,
            "unit": "B/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.51,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "973396792 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.51,
            "unit": "ns/op",
            "extra": "973396792 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "973396792 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "973396792 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anatolii@clearhavencm.com",
            "name": "toli-ch",
            "username": "toli-ch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "880dc703453d2ea503bb38d8c1696cfea9dd26ba",
          "message": "Fix OS and architecture detection for Windows (#432)",
          "timestamp": "2025-09-01T13:21:29+08:00",
          "tree_id": "98a3583ca23297f52e25513875761d8a106008d7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/880dc703453d2ea503bb38d8c1696cfea9dd26ba"
        },
        "date": 1756704329199,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141628345,
            "unit": "ns/op\t 1569289 B/op\t   27517 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141628345,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569289,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.87,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "943166908 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.87,
            "unit": "ns/op",
            "extra": "943166908 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "943166908 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "943166908 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c57624f5dade94f066b36403f2b121177018c95",
          "message": "docs: add comprehensive development documentation (#433)",
          "timestamp": "2025-09-01T13:30:42+08:00",
          "tree_id": "7077202a5160074bc9496fc4306d482d83c9f61a",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5c57624f5dade94f066b36403f2b121177018c95"
        },
        "date": 1756704883885,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137425763,
            "unit": "ns/op\t 1569572 B/op\t   27517 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137425763,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569572,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.85,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "969734533 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.85,
            "unit": "ns/op",
            "extra": "969734533 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "969734533 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "969734533 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4c32d32eaf936da574b86c2dff911b919e6c721",
          "message": "feat: propagate plugin unique identifier to serverless control plane (#428)\n\n* feat: propagate plugin unique identifier to serverless\n\n* resolve conflict",
          "timestamp": "2025-09-03T11:01:48+08:00",
          "tree_id": "11b239790c156b8130abde395ab7580f5f7d50d2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a4c32d32eaf936da574b86c2dff911b919e6c721"
        },
        "date": 1756868739208,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141548500,
            "unit": "ns/op\t 1569397 B/op\t   27517 allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141548500,
            "unit": "ns/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569397,
            "unit": "B/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "247 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.53,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "972546351 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.53,
            "unit": "ns/op",
            "extra": "972546351 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "972546351 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "972546351 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4da677c5e88beeda4a93a6d2295b113dd2223c8",
          "message": "bump dify-cloud-kit version to v0.1.0 (#442)",
          "timestamp": "2025-09-03T18:08:28+08:00",
          "tree_id": "d53d3cb4dac25c4f13c873e6b35049a547f9fdac",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b4da677c5e88beeda4a93a6d2295b113dd2223c8"
        },
        "date": 1756894347718,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138368366,
            "unit": "ns/op\t 1569248 B/op\t   27516 allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138368366,
            "unit": "ns/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569248,
            "unit": "B/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27516,
            "unit": "allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.58,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981779443 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.58,
            "unit": "ns/op",
            "extra": "981779443 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981779443 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981779443 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "blackxin55+@gmail.com",
            "name": "kenwoodjw",
            "username": "kenwoodjw"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb83075acdafb60ee4f46451faca051ecf8387c8",
          "message": "feat: add max-size flag (#445)\n\nSigned-off-by: kenwoodjw <blackxin55+@gmail.com>",
          "timestamp": "2025-09-12T19:26:29+08:00",
          "tree_id": "0ab3206bc502a47f138fccbc97c9677708a0593e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/bb83075acdafb60ee4f46451faca051ecf8387c8"
        },
        "date": 1757676635366,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 142895713,
            "unit": "ns/op\t 1569279 B/op\t   27517 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 142895713,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569279,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.92,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "978797227 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.92,
            "unit": "ns/op",
            "extra": "978797227 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "978797227 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "978797227 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6bb4967a877e79a61da5043194b14b82860d63c",
          "message": "fix lock release (#447)",
          "timestamp": "2025-09-12T19:30:01+08:00",
          "tree_id": "ba2346226aa19372f42d1b42c3e211d829747d51",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/e6bb4967a877e79a61da5043194b14b82860d63c"
        },
        "date": 1757676840059,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 136158651,
            "unit": "ns/op\t 1569465 B/op\t   27517 allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 136158651,
            "unit": "ns/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569465,
            "unit": "B/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.16,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "997241552 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.16,
            "unit": "ns/op",
            "extra": "997241552 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "997241552 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "997241552 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9e3081bd17ed8a17eb03e8bf913320972441f700",
          "message": "feat: support orphan plugin (#440)\n\n* support orphan plugin in serverless mode\n\n* add validation to UpgradePlugin\n\n* log reinstalls",
          "timestamp": "2025-09-12T20:34:38+08:00",
          "tree_id": "49ae790bc1a04ef59fa6bd9216d743e10960fe55",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9e3081bd17ed8a17eb03e8bf913320972441f700"
        },
        "date": 1757680719670,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138168789,
            "unit": "ns/op\t 1569095 B/op\t   27517 allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138168789,
            "unit": "ns/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569095,
            "unit": "B/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.56,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "971132616 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.56,
            "unit": "ns/op",
            "extra": "971132616 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "971132616 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "971132616 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "878edde4559a2955fdb785004d3a53ce91d02b96",
          "message": "feat(datasource): Implement datasource validation and invocation steps (#295)\n\n* feat(datasource): Implement datasource validation and invocation steps\n\n- Added new functionality for validating datasource credentials and invoking the first and second steps of the datasource process.\n- Introduced new API endpoints for datasource operations in the HTTP server.\n- Created corresponding service and controller methods to handle datasource requests.\n- Defined new request and response structures for datasource operations in the entities package.\n\n* feat: add routes\n\n* feat(datasource): Add initial datasource models and validation\n\n- Introduced new `DatasourceInstallation` model to represent datasource installations with relevant fields.\n- Created `datasource.go` file for future datasource service implementation.\n- Enhanced `datasource_declaration.go` with new types and validation functions for datasource provider and parameters.\n- Updated `plugin_declaration.go` to include datasource support in plugin structures.\n- Refactored `agent_declaration.go` and `tool_declaration.go` to use a unified `ParameterOption` type for options.\n\n* refactor(datasource): Update request and response types for online document content retrieval\n\n- Renamed and updated request and response types for the `DatasourceGetOnlineDocumentPageContent` function to improve clarity and consistency.\n- Introduced `RequestInvokeOnlineDocumentDatasourceGetContent` and `DatasourceInvokeOnlineDocumentGetContentResponse` types.\n- Adjusted related function signatures and dispatchers to reflect the new types across the datasource service and controller implementations.\n\n* feat(datasource): Implement datasource installation handling\n\n- Added functionality to create and update `DatasourceInstallation` records during plugin installation and upgrade processes.\n- Enhanced the `InstallPlugin` function to create a new datasource installation if a datasource declaration is present.\n- Updated the `UpgradePlugin` function to handle the deletion of the original datasource installation and creation of a new one if the datasource declaration changes.\n\n* feat(datasource): Add datasource registration handling in plugin runtime\n\n- Introduced handling for datasource declarations in the plugin runtime.\n- Updated `RemotePluginRuntime` to track datasource registration status.\n- Enhanced message processing to include validation and assignment of datasource declarations.\n\n* feat(datasource): Implement datasource listing and retrieval endpoints\n\n- Added `ListDatasources` and `GetDatasource` functions to the service layer for handling datasource queries.\n- Created corresponding controller methods to process HTTP requests for listing and retrieving datasources.\n- Implemented request validation for tenant ID, page, page size, plugin ID, and provider parameters.\n\n* add datasource routes\n\n* feat(datasource): Add icon remapping for datasource declarations\n\n- Implemented functionality to remap icons for both the main datasource and its individual datasources within the plugin declaration.\n- Enhanced error handling to provide clearer feedback when remapping fails.\n\n* fix(datasource): update OAuthSchema validation to remove unnecessary 'dive' tag\n\n- Modified the validation tag for OAuthSchema in DatasourceProviderDeclaration to simplify the validation process by removing the 'dive' requirement.\n\n* feat(tests): add datasource declaration parsing and output\n\n- Introduced a new main.go file for testing datasource declaration parsing.\n- Implemented JSON unmarshalling for RemotePluginRegisterPayload and DatasourceProviderDeclaration.\n- Added a sample datasource declaration for testing purposes.\n\n* fix(plugin): improve error handling in UninstallPlugin and add datasource deletion\n\n- Enhanced error handling to return a specific message when a plugin is not installed.\n- Added functionality to delete the associated datasource installation during the uninstallation process.\n\n* feat(datasource): add support for decoding datasource provider declaration\n\n- Added custom JSON marshalling and unmarshalling methods to handle CredentialsSchema and Datasources more effectively.\n- Improved error handling during YAML unmarshalling to support both object and array formats for CredentialsSchema.\n- Ensured proper initialization of DatasourceFiles and Tags to prevent nil references.\n\n* fix: provider type\n\n* refactor(datasource): simplify JSON unmarshalling for CredentialsSchema\n\n- Removed complex handling of CredentialsSchema in the UnmarshalJSON method, focusing on the Datasources field.\n- Streamlined the code to improve readability and maintainability by eliminating unnecessary checks and logic related to CredentialsSchema.\n\n* feat: streaming datasource\n\n* feat: datasource\n\n* feat: datasource\n\n* feat:datasource\n\n* feat:datasource\n\n* feat:datasource\n\n* feat: add redirect_uri field to OAuth request structs\n\n* feat: add online driver file request and response structures\n\n* feat: add online driver file request and response structures\n\n* feat: add online_driver datasource type to validation\n\n* feat: rename online driver to online drive and update related classes and methods :)\n\n* refactor: rename OnlineDocumentPageChunk to DatasourceGetPagesResponse and update related references\n\n* feat: update request types for online drive browsing and downloading\n\n* feat: add metadata field to OAuthGetCredentialsResult\n\n* feat: built-in json schema definations\n\n* feat(plugin_entities): add built-in schema definitions and processing for datasource YAML\n\n* test(plugin_entities): add unit tests for schema definitions and YAML processing\n\n* refactor(plugin_entities): centralize built-in schema definitions and processing\n\n* refactor(plugin_entities): remove unused properties from built-in schema definitions\n\n* refactor(plugin_entities): built-in schema & new datasource structure\n\n* refactor(plugin_entities): enhance schema processing with  checks and error handling\n\n* refactor(plugin_entities): update validation for OnlineDriveBrowseFilesRequest prefix field to be optional\n\n* refactor(json_schema): remove json schema definitions and validation\n\n* fix(plugin_entities): remove output_schema validation tests\n\n* feat: add rag tag\n\n---------\n\nCo-authored-by: Harry <xh001x@hotmail.com>\nCo-authored-by: Dongyu Li <544104925@qq.com>\nCo-authored-by: Novice <novice12185727@gmail.com>",
          "timestamp": "2025-09-16T17:32:14+08:00",
          "tree_id": "b2fefb814d803f68b6e32ecb697742f20015dc22",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/878edde4559a2955fdb785004d3a53ce91d02b96"
        },
        "date": 1758015378688,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138501775,
            "unit": "ns/op\t 1569414 B/op\t   27517 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138501775,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569414,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.86,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "969006132 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.86,
            "unit": "ns/op",
            "extra": "969006132 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "969006132 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "969006132 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jingfelix@outlook.com",
            "name": "Tianyi Jing",
            "username": "jingfelix"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1dacb201ff6e51f1b782f6e66263e57409542c33",
          "message": "feat(cmd): add datasource template (#449)\n\n* feat: add template for datasource plugins\n\nSigned-off-by: jingfelix <jingfelix@outlook.com>\n\n* fix: description and missing category\n\nSigned-off-by: jingfelix <jingfelix@outlook.com>\n\n---------\n\nSigned-off-by: jingfelix <jingfelix@outlook.com>",
          "timestamp": "2025-09-17T09:40:09+08:00",
          "tree_id": "5462c183cf6b4b837721f7500c798d7eabe977a3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1dacb201ff6e51f1b782f6e66263e57409542c33"
        },
        "date": 1758073453178,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141731784,
            "unit": "ns/op\t 1569578 B/op\t   27517 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141731784,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569578,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.12,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "966010688 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.12,
            "unit": "ns/op",
            "extra": "966010688 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "966010688 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "966010688 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100913391+crazywoola@users.noreply.github.com",
            "name": "crazywoola",
            "username": "crazywoola"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dbbc4a29ccb13947d7bf2678aad1dc8c74d64a70",
          "message": "454 bump cli template (#455)\n\n* feat: update template\n\n* feat: update ja_JP\n\n* feat: update GUIDE.md",
          "timestamp": "2025-09-22T14:41:47+08:00",
          "tree_id": "70cca14091834b37934dcac567422316c8ed8788",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/dbbc4a29ccb13947d7bf2678aad1dc8c74d64a70"
        },
        "date": 1758523544669,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141444104,
            "unit": "ns/op\t 1568932 B/op\t   27517 allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141444104,
            "unit": "ns/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1568932,
            "unit": "B/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "246 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.55,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "953471497 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.55,
            "unit": "ns/op",
            "extra": "953471497 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "953471497 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "953471497 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "oleg.sadov@gmail.com",
            "name": "Oleg Sadov",
            "username": "sadov"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "294a521d54ca2adf69008854c56290e251c1f079",
          "message": "Added git to local.dockerfile (#453)\n\nSigned-off-by: Oleg Sadov <oleg.sadov@gmail.com>",
          "timestamp": "2025-09-23T16:14:24+08:00",
          "tree_id": "0e6ffe9b717a2a6cb69b1a116df25765aeba56ac",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/294a521d54ca2adf69008854c56290e251c1f079"
        },
        "date": 1758615509432,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 143366027,
            "unit": "ns/op\t 1569479 B/op\t   27517 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 143366027,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569479,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.84,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "982948614 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.84,
            "unit": "ns/op",
            "extra": "982948614 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "982948614 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "982948614 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xh001x@hotmail.com",
            "name": "Maries",
            "username": "Mairuis"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "64738319b8cbc0dd0eeeb2cba91f93a838810f73",
          "message": "Fix/json schema (#460)\n\n* fix(agent_declaration): remove unnecessary 'json_schema' validation from OutputSchema\n\n* fix(endpoint): add error handling for missing endpoint configuration in ListPluginEndpoints\n\n* fix(endpoint): update error handling for missing endpoint configuration in ListPluginEndpoints",
          "timestamp": "2025-09-23T23:53:21+08:00",
          "tree_id": "a8dce7972dd2b882c18403ac864dd3b0c5ac26d7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/64738319b8cbc0dd0eeeb2cba91f93a838810f73"
        },
        "date": 1758643034316,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139063073,
            "unit": "ns/op\t 1569736 B/op\t   27517 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139063073,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569736,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.57,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "990837170 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.57,
            "unit": "ns/op",
            "extra": "990837170 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "990837170 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "990837170 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b85253f773a51e39418dd2b7f7685c63421caad2",
          "message": "feat(plugin): implement unauthorized Langgenius plugin blocking (#458)\n\n* feat(plugin): implement unauthorized Langgenius plugin blocking\n\n- Added configuration option to disable installation of plugins falsely claiming Langgenius authorship.\n- Introduced new error handling for unauthorized Langgenius claims during plugin installation.\n- Implemented tests to validate unauthorized Langgenius detection logic.\n- Updated environment configuration and service files to support the new feature.\n\n* fix: typo\n\n* refactor(plugin): update Langgenius plugin signature enforcement\n\n- Renamed configuration option from DISABLE_UNAUTHORIZED_LANGGENIUS_PACKAGE to ENFORCE_LANGGENIUS_PLUGIN_SIGNATURES for clarity.\n- Updated error messages and logic in the plugin installation process to reflect the new configuration.\n- Enhanced tests to validate the behavior of unauthorized Langgenius plugin detection with the new enforcement setting.",
          "timestamp": "2025-09-24T11:28:41+08:00",
          "tree_id": "041f34003dc4c1c83749a9a71e8880781a31d7d6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b85253f773a51e39418dd2b7f7685c63421caad2"
        },
        "date": 1758684759772,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139310303,
            "unit": "ns/op\t 1569546 B/op\t   27516 allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139310303,
            "unit": "ns/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569546,
            "unit": "B/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27516,
            "unit": "allocs/op",
            "extra": "254 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.92,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "966922350 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.92,
            "unit": "ns/op",
            "extra": "966922350 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "966922350 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "966922350 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "obelisk.reg+git@gmail.com",
            "name": "QuantumGhost",
            "username": "QuantumGhost"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "50ff9a31ee865ba9d8f222b34277901e6c7dd449",
          "message": "packaging: add dependencies required by bowenliang123/md_exporter plugin (#466)\n\nsimplify local.dockerfile with heredoc",
          "timestamp": "2025-09-29T18:12:04+08:00",
          "tree_id": "15045ded4045ebd8ef4ce21adaf4384ece57d8db",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/50ff9a31ee865ba9d8f222b34277901e6c7dd449"
        },
        "date": 1759140969000,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138933243,
            "unit": "ns/op\t 1569945 B/op\t   27517 allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138933243,
            "unit": "ns/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569945,
            "unit": "B/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "249 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.8,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "967119381 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.8,
            "unit": "ns/op",
            "extra": "967119381 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "967119381 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "967119381 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "057d8ec0e423ebce267afc34b61995216005a98c",
          "message": "Check manifest when saving plugin packages (#467)",
          "timestamp": "2025-09-29T18:17:06+08:00",
          "tree_id": "ee14838e360fa1b56fc9927f34fc24c7461eb625",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/057d8ec0e423ebce267afc34b61995216005a98c"
        },
        "date": 1759141266178,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137415431,
            "unit": "ns/op\t 1569382 B/op\t   27517 allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137415431,
            "unit": "ns/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569382,
            "unit": "B/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.55,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "972570916 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.55,
            "unit": "ns/op",
            "extra": "972570916 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "972570916 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "972570916 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "40541269+CrabSAMA@users.noreply.github.com",
            "name": "CrabSAMA",
            "username": "CrabSAMA"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2d81bb254ae704470c3edb6aebc612df6a58364c",
          "message": "fix: datasource plugin template typo (#464)",
          "timestamp": "2025-09-29T19:03:59+08:00",
          "tree_id": "07512409bafc1ff25b587baecff405a774d73a01",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2d81bb254ae704470c3edb6aebc612df6a58364c"
        },
        "date": 1759144081740,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 141398507,
            "unit": "ns/op\t 1569659 B/op\t   27517 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 141398507,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569659,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.42,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "945518419 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.42,
            "unit": "ns/op",
            "extra": "945518419 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "945518419 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "945518419 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "96532cb1002db6493805054cf05d028363a52414",
          "message": "Remove Claude code review workflow (#473)",
          "timestamp": "2025-10-14T15:42:32+08:00",
          "tree_id": "1079cbdc25f179eaa3f35179b3cd9866e734e5d9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/96532cb1002db6493805054cf05d028363a52414"
        },
        "date": 1760427995218,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 135196104,
            "unit": "ns/op\t 1569354 B/op\t   27517 allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 135196104,
            "unit": "ns/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569354,
            "unit": "B/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "253 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.31,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "984775656 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.31,
            "unit": "ns/op",
            "extra": "984775656 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "984775656 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "984775656 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "511800046@qq.com",
            "name": "dancingMonkey",
            "username": "dancing-monkey"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d7a48d3d1e9ba3b125e51d641ff8edd091093f2",
          "message": "Invalidate cache when enable endpoint. (#472)\n\nCo-authored-by: chengyi <chengyi02@corp.netease.com>",
          "timestamp": "2025-10-15T19:27:05+08:00",
          "tree_id": "795b2858b50f071bb76fc93b051b1f7f8afb8edc",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9d7a48d3d1e9ba3b125e51d641ff8edd091093f2"
        },
        "date": 1760527867732,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 140298827,
            "unit": "ns/op\t 1569811 B/op\t   27517 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 140298827,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569811,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.1,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "977839221 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.1,
            "unit": "ns/op",
            "extra": "977839221 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "977839221 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "977839221 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "123lzs123@gmail.com",
            "name": "Tonlo",
            "username": "TonloOO"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b06732f2105b470a9e931b9d804c258f025873f6",
          "message": "fix(plugin): support customized stdio buffer size, align serverless runtime with local runtime (#470)\n\n* fix(plugin): support customized stdio buffer size, align serverless runtime with local runtime\n\n* fix(plugin): update config naming to pluginRuntimeBufferSize & pluginRuntimeMaxBufferSize, and keep the compatibility to stdoutBufferSize\n\n* fix: provide a default value for PLUGIN_RUNTIME_BUFFER_SIZE & PLUGIN_RUNTIME_MAX_BUFFER_SIZE\n\n* fix: remove redundant logic\n\n* fix: add compatibility to PLUGIN_STDIO_BUFFER_SIZE & PLUGIN_STDIO_MAX_BUFFER_SIZE",
          "timestamp": "2025-10-15T19:28:21+08:00",
          "tree_id": "0dfefe9c5866a253e302ee7ccdcfa5c1f21ce222",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b06732f2105b470a9e931b9d804c258f025873f6"
        },
        "date": 1760527939101,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 136615963,
            "unit": "ns/op\t 1569124 B/op\t   27516 allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 136615963,
            "unit": "ns/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569124,
            "unit": "B/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27516,
            "unit": "allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.05,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "997007406 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.05,
            "unit": "ns/op",
            "extra": "997007406 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "997007406 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "997007406 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a386efd44672dfcb7f538ea2c7cb666d89ec6a98",
          "message": "build serverless mode image with no-root permission (#463)",
          "timestamp": "2025-10-17T13:50:09+08:00",
          "tree_id": "6612c2a8ab51dd6e71c3ff88d172cac85e40f7ae",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a386efd44672dfcb7f538ea2c7cb666d89ec6a98"
        },
        "date": 1760680446634,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137926327,
            "unit": "ns/op\t 1569584 B/op\t   27517 allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137926327,
            "unit": "ns/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569584,
            "unit": "B/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "258 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.01,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "964167957 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.01,
            "unit": "ns/op",
            "extra": "964167957 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "964167957 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "964167957 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "132866042+AlexChim1231@users.noreply.github.com",
            "name": "Alex Chim",
            "username": "AlexChim1231"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f910b867ccf93cbfc098eec958294e69ec64302",
          "message": "Fixes #479 Add filename for multi modal (#480)\n\n* Update llm.go\n\n* Update pkg/entities/model_entities/llm.go\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n* formatting\n\n* add unit test\n\n---------\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-20T15:42:54+08:00",
          "tree_id": "f8ad2c55440ec1373b70319088a18aa1cf90286a",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1f910b867ccf93cbfc098eec958294e69ec64302"
        },
        "date": 1760946413666,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 137616177,
            "unit": "ns/op\t 1569516 B/op\t   27517 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 137616177,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569516,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.9,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "969851760 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.9,
            "unit": "ns/op",
            "extra": "969851760 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "969851760 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "969851760 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xh001x@hotmail.com",
            "name": "Maries",
            "username": "Mairuis"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4589841b0c31ce199d5595d09730a835a539a1ee",
          "message": "feat: introduce trigger (#482)\n\n* feat(plugins): add FetchPluginReadme endpoint and update launch configurations\n\n* feat: add PluginReadme database model\n\n* feat: implement readme extracting and storage\n\n* feat: implement readme endpoint\n\n* feat: add plugin asset extraction endpoint with caching support\n\n* Implement trigger functionality and clean up dynamic select code\n\n- Added new trigger-related access types and actions in access.go.\n- Introduced new HTTP routes for trigger operations in http_server.gen.go.\n- Updated plugin declaration to include triggers in plugin_entities.\n- Removed unused dynamic select service and controller files.\n- Enhanced message handling in debugging_runtime to support trigger registration.\n\nThis update enhances the plugin system by integrating trigger capabilities while cleaning up legacy code.\n\n* Refactor trigger-related types and enhance dynamic select functionality\n\n- Updated TriggerProviderIdentity and TriggerProviderConfiguration to improve structure and validation.\n- Renamed TriggerConfiguration to TriggerDeclaration for clarity.\n- Added CredentialType to RequestDynamicParameterSelect for better request handling.\n- Enhanced PluginDecoderHelper to read and unmarshal trigger files correctly.\n\nThese changes streamline the trigger system and improve the overall request handling in the plugin architecture.\n\n* Add trigger functionality and enhance database integration\n\n- Introduced TriggerInstallation model for managing trigger installations in the database.\n- Updated autoMigrate function to include trigger installations in the migration process.\n- Added new HTTP routes for listing and retrieving triggers in the HTTP server.\n- Implemented ListTriggers and GetTrigger controller functions for handling trigger requests.\n- Enhanced plugin management functions to create, update, and delete trigger installations during plugin lifecycle events.\n\nThese changes integrate trigger capabilities into the system, improving the overall plugin functionality and management.\n\n* feat: add remapping for trigger icons in MediaBucket\n\n- Enhanced the RemapAssets function to include remapping of trigger identity icons and dark icons.\n- Added error handling for remapping failures to ensure robust asset management.\n\nThese changes improve the handling of trigger assets within the plugin system, ensuring icons are correctly remapped as needed.\n\n* feat: add Multiple field to TriggerParameter for enhanced configuration\n\n- Introduced a new Multiple field in the TriggerParameter struct to allow for multiple values in trigger configurations.\n- This addition improves the flexibility of trigger parameters within the plugin system.\n\nThese changes enhance the capability of trigger parameters, enabling more complex configurations.\n\n* feat: add Multiple field to ProviderConfig for enhanced configuration\n\n- Introduced a new Multiple field in the ProviderConfig struct to allow for multiple values in provider configurations.\n- This addition improves the flexibility of provider options within the plugin system.\n\nThese changes enhance the capability of provider configurations, enabling more complex setups.\n\n* fix(plugin): update validation error messages in ManifestValidate method\n\n- Enhanced error messages in the ManifestValidate function to include 'trigger' in the validation checks for plugin declarations.\n- Updated logic to ensure that all relevant fields are considered when validating the presence of mutually exclusive parameters.\n\n* feat(trigger): add CHECKBOX parameter type to plugin entities  and refactor the trigger provider strcuture\n\n- Introduced a new CHECKBOX parameter type in constant.go for plugin entities.\n- Updated tool_declaration.go and trigger_declaration.go to include TOOL_PARAMETER_TYPE_CHECKBOX and TRIGGER_PARAMETER_TYPE_CHECKBOX respectively.\n- Enhanced validation logic to accommodate the new CHECKBOX type in parameter checks.\n\n* fix(trigger): update SubscriptionSchema validation in TriggerProviderDeclaration\n\n- Changed SubscriptionSchema validation from 'omitempty' to 'required' in TriggerProviderDeclaration to ensure it is always provided.\n- Updated SubscriptionConstructor field to be a pointer to allow for optional inclusion in the trigger provider configuration.\n\n* fix(trigger): rename ParametersSchema to Parameters in SubscriptionConstructor\n\n- Updated the SubscriptionConstructor struct to rename the ParametersSchema field to Parameters for consistency.\n- Adjusted related JSON and YAML marshaling logic to reflect the new field name, ensuring proper handling of trigger parameters.\n\n* refactor(trigger): enhance YAML unmarshalling for SubscriptionConstructor and SubscriptionSchema\n\n- Introduced a new helper function to convert YAML nodes to ProviderConfig lists, improving the handling of subscription_schema and credentials_schema.\n- Updated the UnmarshalYAML method to utilize the new function, simplifying the logic for parsing different YAML formats.\n- Ensured proper initialization of SubscriptionConstructor fields to prevent nil pointer dereferences.\n\n* fix(trigger): update SubscriptionConstructor validation in TriggerProviderDeclaration\n\n- Changed the validation for SubscriptionConstructor in TriggerProviderDeclaration from 'omitempty,dive' to 'omitempty' to simplify the validation logic.\n- Ensured that the SubscriptionConstructor field remains optional while maintaining its intended functionality.\n\n* refactor(trigger): rename Trigger to Event in plugin entities and related structures\n\n- Updated the naming conventions in trigger_declaration.go to replace 'Trigger' with 'Event' for better clarity and consistency.\n- Adjusted related types, validation functions, and unmarshalling logic to reflect the new 'Event' terminology.\n- Ensured that all references to triggers in the codebase are updated to events, including in the SubscriptionConstructor and response structures.\n\n* refactor(trigger): rename TriggerInvoke to TriggerInvokeEvent and update related structures\n\n- Renamed TriggerInvoke function and associated request/response types to TriggerInvokeEvent for improved clarity.\n- Updated routing and controller methods to reflect the new naming convention.\n- Ensured all references to the trigger invoke functionality are consistent with the new event terminology.\n\n* refactor(trigger): remove Subscription struct from trigger_declaration.go and update TriggerDispatchEventRequest\n\n- Removed the Subscription struct from trigger_declaration.go to streamline the codebase.\n- Added Credentials field to TriggerDispatchEventRequest for enhanced functionality and clarity.\n- Ensured that the changes maintain consistency with the existing naming conventions and structures.\n\n* fix(trigger): improve nil checks for SubscriptionConstructor in TriggerProviderDeclaration\n\n- Added nil checks for SubscriptionConstructor before accessing its fields to prevent potential nil pointer dereferences.\n- Ensured that Parameters and CredentialsSchema are initialized only if SubscriptionConstructor is not nil, enhancing code robustness.\n\n* fix(plugin): add recovery mechanism in OnTraffic to handle panics\n\n- Introduced a deferred function in OnTraffic to recover from panics, logging the error and stack trace for better debugging.\n- This enhancement improves the stability of the DifyServer by preventing crashes due to unexpected runtime errors.\n\n* feat(trigger): add Subscription field to TriggerInvokeEventRequest\n\n- Introduced a new Subscription field in the TriggerInvokeEventRequest struct to accommodate subscription data.\n- Ensured the field is marked as required, enhancing the request's functionality and validation requirements.\n\n* refactor(event): simplify EventDescription structure in EventDeclaration\n\n- Removed the EventDescription struct and replaced it with a direct I18nObject field in EventDeclaration.\n- This change streamlines the event configuration by reducing complexity while maintaining required validation for the description.\n\n* feat(trigger): add UserID field to TriggerDispatchEventResponse\n\n- Introduced a new UserID field in the TriggerDispatchEventResponse struct to include user identification in the response.\n- The field is marked as optional, enhancing the response's flexibility while maintaining existing functionality.\n\n* feat: add payload to TriggerDispatchEventResponse\n\n* fix\n\n* feat(trigger): update TriggerDispatchEventResponse structure\n\n* fix: avoid path collusion\n\n* fix: missing )\n\n* fix: query param\n\n* fix: form param\n\n* fix: remove redundant dynamic parameter access type\n\n* fix: remove dynamic parameter access type from validation\n\n* Update internal/server/controllers/plugins.go\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Stream <Stream_2@qq.com>\nCo-authored-by: Yeuoly <admin@srmxy.cn>\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-29T13:56:58+08:00",
          "tree_id": "c31f507fe68fc44be7ca18e3d78820d02a0d98ff",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/4589841b0c31ce199d5595d09730a835a539a1ee"
        },
        "date": 1761717661780,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138971349,
            "unit": "ns/op\t 1569491 B/op\t   27517 allocs/op",
            "extra": "256 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138971349,
            "unit": "ns/op",
            "extra": "256 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569491,
            "unit": "B/op",
            "extra": "256 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "256 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.85,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "967477395 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.85,
            "unit": "ns/op",
            "extra": "967477395 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "967477395 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "967477395 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xh001x@hotmail.com",
            "name": "Maries",
            "username": "Mairuis"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06afbeca89f12dba42b07843aba5e6e9a49686be",
          "message": "feat(trigger): add Cancelled field to TriggerInvokeEventResponse for enhanced request handling (#496)",
          "timestamp": "2025-11-05T14:18:20+08:00",
          "tree_id": "759501c1908f68cc357105163b2103101f32d510",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/06afbeca89f12dba42b07843aba5e6e9a49686be"
        },
        "date": 1762323731083,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 136688639,
            "unit": "ns/op\t 1569238 B/op\t   27516 allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 136688639,
            "unit": "ns/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569238,
            "unit": "B/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27516,
            "unit": "allocs/op",
            "extra": "255 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.38,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "970970695 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.38,
            "unit": "ns/op",
            "extra": "970970695 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "970970695 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "970970695 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "70ba852ecc941b2949e1c9f01772a8e8a89b8f39",
          "message": "feat: cli tool support create trigger plugins (#485)\n\n* feat: cli tool support create trigger plugins\n\n* fix(trigger): update placeholder comment in SubscriptionConstructor for webhook registration\n\n---------\n\nCo-authored-by: Harry <xh001x@hotmail.com>",
          "timestamp": "2025-11-05T15:45:58+08:00",
          "tree_id": "f19c367e22f375b0fa1fda40de178657830239ad",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/70ba852ecc941b2949e1c9f01772a8e8a89b8f39"
        },
        "date": 1762328998597,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 138357760,
            "unit": "ns/op\t 1569109 B/op\t   27516 allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 138357760,
            "unit": "ns/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569109,
            "unit": "B/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27516,
            "unit": "allocs/op",
            "extra": "248 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.58,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "969538563 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.58,
            "unit": "ns/op",
            "extra": "969538563 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "969538563 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "969538563 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20fc156f5c99908b6bda5e58c02a2b81c9c2c020",
          "message": "remove platform in go build (#505)",
          "timestamp": "2025-11-18T13:50:40+08:00",
          "tree_id": "0624e88bbbf5860032db92b818e3ca6aa5a2c343",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/20fc156f5c99908b6bda5e58c02a2b81c9c2c020"
        },
        "date": 1763445276723,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 139292708,
            "unit": "ns/op\t 1569295 B/op\t   27517 allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 139292708,
            "unit": "ns/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569295,
            "unit": "B/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "250 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 37.21,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "962360102 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.21,
            "unit": "ns/op",
            "extra": "962360102 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "962360102 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "962360102 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "610087273@qq.com",
            "name": "sHuXnHs",
            "username": "shuxnhs"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad4a7c4d738d150ccee86fc20e071359e6f12887",
          "message": "tx cos support endpoint (#506)",
          "timestamp": "2025-11-18T14:14:00+08:00",
          "tree_id": "0ac6513995a656ec17362244894f5948a84edbb7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ad4a7c4d738d150ccee86fc20e071359e6f12887"
        },
        "date": 1763446676751,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkLocalOpenAILLMInvocation",
            "value": 134373757,
            "unit": "ns/op\t 1569599 B/op\t   27517 allocs/op",
            "extra": "260 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - ns/op",
            "value": 134373757,
            "unit": "ns/op",
            "extra": "260 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - B/op",
            "value": 1569599,
            "unit": "B/op",
            "extra": "260 times\n4 procs"
          },
          {
            "name": "BenchmarkLocalOpenAILLMInvocation - allocs/op",
            "value": 27517,
            "unit": "allocs/op",
            "extra": "260 times\n4 procs"
          },
          {
            "name": "BenchmarkStream",
            "value": 36.35,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "969859608 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.35,
            "unit": "ns/op",
            "extra": "969859608 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "969859608 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "969859608 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "888ad788bccc16ff244fef11ce593bfa6fe9d360",
          "message": "refactor: plugin lifecycle control panel (#499)\n\n* refactor: introduce local plugin control panel and cleanup environment setup process\n\n* fix: args\n\n* refactor: new local runtime\n\n* temp: stash work for refactor on RemotePluginServer\n\n* refactor: unify local runtime lifetime and sperate init environment process\n\n* chore: add missing files\n\n* stash\n\n* refactor: local plugin lifetime control\n\n* refactor: complete installation process of control panel\n\n* refactor: adapt service layer to new controlpanel\n\n* refactor: pluginManager.Install\n\n* fix: add routine wrap to InstallServerless, avoid blocking main thread\n\n* feat: reinstall serverless runtime\n\n* chore: add comments to Reinstall and update confusing naming\n\n* refactor: unify install plugin service\n\n* refactor: add labels to debugging runtime\n\n* refactor: add getters to plugin manager\n\n* refactor: split install service to decode/install_task/install service\n\n* ???\n\n* refactor: adapt controllers\n\n* refactor: session write\n\n* refactor: session runtime\n\n* Refine install task orchestration (#501)\n\n* refactor: installing task\n\n* refactor cluster management, decouple lifetime management and cluster\n\n* fix cli test command\n\n* fix: cleanup TODO comments and implement GracefulStop for instance\n\n* feat: add logger to control panel\n\n* fix: multiple nil references\n\n* refactor: better lifetime control\n\n* refactor: better cycle interval\n\n* fix(LocalPluginRuntime): prevent returning err when it's not  error\n\n* fix: avoid adding empty PipExtraArgs\n\n* fix: missing errors in Environment init\n\n* fix: add truncateMessage to avoid db explosion\n\n* cleanup: better lifecycle management\n\n* fix: init status at the beginning of installation\n\n* optimize: GracefulStop for pluginInstance\n\n* refactor: tests\n\n* refactor: centralize routine labels (#504)\n\n* cleanup: RoutineKey\n\n* fix: init routine pool\n\n* fix: correctly handle cluster register error\n\n* fix: memory leak\n\n* fix: add \\n to instance write\n\n* fix(installer.go): set success to true after succeed for defer func\n\n* refactor\n\n* fix: missing cwd in testutils\n\n* fix: scaleup default runtime nums to 1 when testing\n\n* fix: localruntime appconfig in testing module\n\n* Update internal/core/local_runtime/load_balancing.go\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n* fix: more efficiency implement in installer_local.go\n\n* fix: returns after failing in onDebuggingRuntimeDisconnected\n\n* fix: returns after failing in onDebuggingRuntimeDisconnected\n\n* fix: splits tests\n\n* refactor: naming\n\n* refactor: manifest.VersionX\n\n* fix: adapt SetDefault to tests\n\n* fix: enforce use constants in DBType\n\n* fix: generate\n\n* fix: linter\n\n* cleanup tests\n\n* refactor: change  package to\n\n* cleanup: useless codes\n\n* Update internal/cluster/plugin.go\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n* cleanup\n\n* refactor: decouple connection_key management from debugging_time\n\n* refactor: confused naming\n\n* feat: recycle resources to adapt to https://github.com/langgenius/dify-plugin-daemon/pull/500\n\n* refactor: confusing redirecting\n\n* fix: support get serverless runtime\n\n* fix: race condition in Launching\n\n* fix: avoid ManifestValidate in first step of debugging handshake\n\n* fix: adding ReleaseAllLocks to finalizers\n\n* wtf: what a beautiful code\n\n* refactor: rename Stream.Async to Stream.Process\n\n* fix: kill process if daed instance was detected\n\n* fix: correctly handle failures\n\n* fix: consistence of difference interfaces\n\n* fix: add stacktrace to panic\n\n* fix: only trigger once  event\n\n* fix: ensure plugin runtime was shutdown\n\n* feat: cleanup install tasks\n\n* fix: add scale logs\n\n---------\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-18T17:28:02+08:00",
          "tree_id": "82a34f96a08bf1263a3776a134c24074665253b5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/888ad788bccc16ff244fef11ce593bfa6fe9d360"
        },
        "date": 1763458168996,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.53,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "982962924 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.53,
            "unit": "ns/op",
            "extra": "982962924 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "982962924 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "982962924 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20a40526f24609daaacb1e82d4db17778f326a58",
          "message": "bump golang to 1.25 (#507)\n\n* bump golang to 1.25\n\n* bump",
          "timestamp": "2025-11-18T18:20:29+08:00",
          "tree_id": "2c1b23763214b8913dfa3debe71c159cd05182a7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/20a40526f24609daaacb1e82d4db17778f326a58"
        },
        "date": 1763461321521,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.43,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "946707218 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.43,
            "unit": "ns/op",
            "extra": "946707218 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "946707218 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "946707218 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c1ff2515aee59a8ec8908fd7d4c5710c59fa52d8",
          "message": "fix: remove restriction of orphan plugins in local mode (#509)",
          "timestamp": "2025-11-24T17:34:32+08:00",
          "tree_id": "aa71bb226eda648fa50f01890cd01737f02cc77d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c1ff2515aee59a8ec8908fd7d4c5710c59fa52d8"
        },
        "date": 1763977012659,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.5,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "988442043 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.5,
            "unit": "ns/op",
            "extra": "988442043 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "988442043 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "988442043 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e10b48fccd804fe7fd1522fe1cbc9060ea502080",
          "message": "fix: remote debug not work (#515)",
          "timestamp": "2025-12-02T16:12:17+08:00",
          "tree_id": "268ef38113b21a0b90f0c4380a48a6980c554352",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/e10b48fccd804fe7fd1522fe1cbc9060ea502080"
        },
        "date": 1764663278341,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 39.68,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "906754461 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 39.68,
            "unit": "ns/op",
            "extra": "906754461 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "906754461 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "906754461 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b25ad67bac565eb1f42d31cbf9e2d59a5fe1038",
          "message": "fix: tool and trigger not response icon_dark (#517)",
          "timestamp": "2025-12-02T16:12:51+08:00",
          "tree_id": "4e13fd9a0b583706c79c60c77b8fc75dbadb2373",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/4b25ad67bac565eb1f42d31cbf9e2d59a5fe1038"
        },
        "date": 1764663318681,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.54,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "990280719 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.54,
            "unit": "ns/op",
            "extra": "990280719 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "990280719 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "990280719 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "BorisPolonsky@users.noreply.github.com",
            "name": "Boris Polonsky",
            "username": "BorisPolonsky"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3d1a652e65f3eff006368b513207aefb1594b4d",
          "message": "Rename InstallToLocalFromPkg to InstallToLocal (#511)",
          "timestamp": "2025-12-02T20:19:44+08:00",
          "tree_id": "56970103f62abbb90f1fbc0a17a1b5a182867597",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d3d1a652e65f3eff006368b513207aefb1594b4d"
        },
        "date": 1764678132580,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.01,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981622772 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.01,
            "unit": "ns/op",
            "extra": "981622772 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981622772 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981622772 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9546889309ee2c90dc01c5722712918bd4da466",
          "message": "enterprise related adjustment (#510)\n\n* remove enterprise logics\n\n* release lock if runtime already installed\n\n* support setting serverless endpoint by api\n\n* remove global tenant id totally\n\n* scan timeout tasks\n\n* adding comments\n\n* use index in loop\n\n* add log",
          "timestamp": "2025-12-03T18:13:54+08:00",
          "tree_id": "f4108d5817e4513e6252f25a0d13aac4056d7d3f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f9546889309ee2c90dc01c5722712918bd4da466"
        },
        "date": 1764756986140,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.42,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "984699484 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.42,
            "unit": "ns/op",
            "extra": "984699484 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "984699484 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "984699484 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68db8475c9a84014f23459708c5ab8d6238a4769",
          "message": "fix: fix ReadCloser is not closed (#518)",
          "timestamp": "2025-12-03T18:18:30+08:00",
          "tree_id": "e24b32dac50e2a9a0bb609f7c23ad8c55decb76e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/68db8475c9a84014f23459708c5ab8d6238a4769"
        },
        "date": 1764757270139,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.36,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "993393021 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.36,
            "unit": "ns/op",
            "extra": "993393021 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "993393021 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "993393021 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77637afbc5ec0a15c9616850c891a038ba11eca6",
          "message": "fix: handle connection close on the connector side (#522)",
          "timestamp": "2025-12-07T18:02:44+08:00",
          "tree_id": "06e9f01a7f9bc0f3ca8802bf4ff929bff9e63cda",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/77637afbc5ec0a15c9616850c891a038ba11eca6"
        },
        "date": 1765101906168,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.63,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "964405075 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.63,
            "unit": "ns/op",
            "extra": "964405075 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "964405075 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "964405075 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89ebb771887b8d02178d849ac3cc3a247f55b24c",
          "message": "feat: to support tool multi-select input (#523)",
          "timestamp": "2025-12-08T12:32:57+08:00",
          "tree_id": "33401d7e929e8bd3df03a82b1f0df520285c9d09",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/89ebb771887b8d02178d849ac3cc3a247f55b24c"
        },
        "date": 1765168524597,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 39.43,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "906485782 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 39.43,
            "unit": "ns/op",
            "extra": "906485782 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "906485782 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "906485782 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "longbing.ljw@oceanbase.com",
            "name": "longbingljw",
            "username": "longbingljw"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad7d3a1ab7be32c59b7b57d8bf7118b07ed98c56",
          "message": "update config after mysql adaptation (#514)\n\n* update config after mysql adaptation\n\n* fix\n\n* fix",
          "timestamp": "2025-12-08T16:38:26+08:00",
          "tree_id": "cd403b12452400031580438be55ec608743febcd",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ad7d3a1ab7be32c59b7b57d8bf7118b07ed98c56"
        },
        "date": 1765183259933,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.65,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "987841123 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.65,
            "unit": "ns/op",
            "extra": "987841123 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "987841123 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "987841123 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d282de6a1740335370956a267e6a20e8ae09227",
          "message": "feat: support multimodal rerank and embedding (#503)\n\n* fix: align multimodal permission mapping\n\n* fix: implement mock interface for multimodal embeddings\n\n* fix: support multimodal embedding\n\n* fix: incorrect reference",
          "timestamp": "2025-12-09T14:56:11+08:00",
          "tree_id": "669c78f09c9a4961fae217c23cf2131d1c88447e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0d282de6a1740335370956a267e6a20e8ae09227"
        },
        "date": 1765263515491,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.2,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "970659117 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.2,
            "unit": "ns/op",
            "extra": "970659117 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "970659117 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "970659117 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xh001x@hotmail.com",
            "name": "Maries",
            "username": "Mairuis"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e5743aef671e8736b33b31a18658e246803204c",
          "message": "feat: implement locking mechanism for concurrent plugin installation and upgrade (#526)\n\n* add locking to prevent simultaneous installations of the same plugin\n* ensure proper unlocking of keys in case of errors during installation and upgrade\n* handle database not found error in DeletePluginInstallationItemFromTask",
          "timestamp": "2025-12-10T17:27:43+08:00",
          "tree_id": "1851307b9b63f90ce439dd6958cbb7f5cb261932",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/8e5743aef671e8736b33b31a18658e246803204c"
        },
        "date": 1765359018954,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.46,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "984624910 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.46,
            "unit": "ns/op",
            "extra": "984624910 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "984624910 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "984624910 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "xh001x@hotmail.com",
            "name": "Maries",
            "username": "Mairuis"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "96b51115cb30f008bf4eda7e3787ea27d39c18e2",
          "message": "fix: add unique index for plugin installation to prevent duplicate entries (#528)",
          "timestamp": "2025-12-10T18:54:25+08:00",
          "tree_id": "774e326f33ad0a66a226bd71ed0d972967069a1d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/96b51115cb30f008bf4eda7e3787ea27d39c18e2"
        },
        "date": 1765364208384,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.29,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "984446544 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.29,
            "unit": "ns/op",
            "extra": "984446544 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "984446544 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "984446544 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9cdcdb492e766ab20b36f27e8cf10c2891d12a53",
          "message": "chore(deps): bump golang.org/x/crypto from 0.40.0 to 0.45.0 (#531)",
          "timestamp": "2025-12-12T12:06:57+08:00",
          "tree_id": "a69f6446edd432eedaf9e246f2fb7c87543aea52",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9cdcdb492e766ab20b36f27e8cf10c2891d12a53"
        },
        "date": 1765512557816,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 31.01,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 31.01,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0eb2cbe2847577a75d8d411071724355202afdaf",
          "message": "Fix/remove tenant id reference in readme service (#530)\n\n* fix: remove tenant ID reference from plugin readme service\n\n* fix: rename PluginReadme to PluginReadmeRecord to remove tenant ID reference\n\n* fix: handle error when saving plugin readme map to database\n\n* fix: remove TenantId from FetchPluginReadme request binding\n\n* fix: standardize error message casing for plugin unique identifier validation",
          "timestamp": "2025-12-12T15:35:06+08:00",
          "tree_id": "b7b4257ad570a51c7782b9ff16814d504c364079",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0eb2cbe2847577a75d8d411071724355202afdaf"
        },
        "date": 1765524983997,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.75,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.75,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "11e00ea0268a233a299e55ad4f827c5d8f87278e",
          "message": "refactor: remove uuid-ossp dependency and update ID generation logic (#536)\n\n* refactor: remove uuid-ossp dependency and update ID generation logic\n\n* fix: condition error",
          "timestamp": "2025-12-13T16:25:15+08:00",
          "tree_id": "bd3781df4ed56b2cc6609bb14c43b57d8828d70f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/11e00ea0268a233a299e55ad4f827c5d8f87278e"
        },
        "date": 1765614396106,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.4,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "981869842 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.4,
            "unit": "ns/op",
            "extra": "981869842 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "981869842 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "981869842 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72e9a7bc21acd14f7994f0b496da6454b99ee7fc",
          "message": "fix: plugin log not display after refactor (#537)\n\n* fix: plugin log not display after refactor\n\n* Update internal/core/local_runtime/notifier_logger.go\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n* feat: add logging support for local runtime instance events\n\n---------\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\nCo-authored-by: Yeuoly <admin@srmxy.cn>",
          "timestamp": "2025-12-16T14:14:19+08:00",
          "tree_id": "0e15981e67ea9ef4607343e4725d27d2db73e7c4",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/72e9a7bc21acd14f7994f0b496da6454b99ee7fc"
        },
        "date": 1765865741998,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 31.17,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 31.17,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "myg133@qq.com",
            "name": "Michael.Y.Ma",
            "username": "myg133"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ff1c2c9f203387d3e432372b137ad2d825720d1",
          "message": "Feat: Add OSS-specific parameters for HW and ALI private deployment (#539)\n\n* Update internal/types/app/config.go\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n* Update internal/server/server.go\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n---------\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-17T16:36:56+08:00",
          "tree_id": "09a79d0e07e8024140d3e92b62288cebf882f1a7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/8ff1c2c9f203387d3e432372b137ad2d825720d1"
        },
        "date": 1765960757196,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.44,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.44,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b75eed6b7c14d1d755c3e9cac59c4d847bec2c1",
          "message": "refactor: separate CI tests, and support pg bouncer (#529)\n\n* feat: add support for PgBouncer in database initialization\n\n* refactor: consolidate gorm configuration for database connection\n\n* Add MySQL and multi-driver DB integration tests (#535)\n\n* feat: streamline integration tests by using a centralized docker-compose file\n\n* fix: add timeout\n\n* refactor: replace inline service definitions with docker-compose action for integration tests\n\n* fix: update pgbouncer image and environment variable names for consistency",
          "timestamp": "2025-12-17T22:08:47+08:00",
          "tree_id": "a83a987a0bd30204c67985e69ef98255d1ed2dcc",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/4b75eed6b7c14d1d755c3e9cac59c4d847bec2c1"
        },
        "date": 1765980669036,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.24,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.24,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38ec23dabf086bfcc4420a4174a6d67daf3ad794",
          "message": "fix: add default database for pg bouncer support (#545)",
          "timestamp": "2025-12-19T15:29:44+08:00",
          "tree_id": "395bf4ef3c2cef0f37e1c760039c364eb24deee5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/38ec23dabf086bfcc4420a4174a6d67daf3ad794"
        },
        "date": 1766129530270,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.59,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.59,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sjhpzx@gmail.com",
            "name": "Xin Zhang",
            "username": "zhangx1n"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f48fdbc3cbeba733249097f543fe92525288ddb",
          "message": "Align plugin manifest validation error messages with regex length limits (#547)",
          "timestamp": "2025-12-19T15:33:21+08:00",
          "tree_id": "66111b18392850f2987f799c00f7becc11c1a0e7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/4f48fdbc3cbeba733249097f543fe92525288ddb"
        },
        "date": 1766129741615,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.57,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.57,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66fa57e415566678ce51b45abefdea989d0ba3e7",
          "message": "fix: enhance process management to prevent zombie processes and clarify instance state handling (#544)",
          "timestamp": "2025-12-19T15:47:36+08:00",
          "tree_id": "f8badf5d22c2b4ec7db461d3e43afe45265b4ef2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/66fa57e415566678ce51b45abefdea989d0ba3e7"
        },
        "date": 1766130600874,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 31.46,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 31.46,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "songyippee@gmail.com",
            "name": "Yippee Song",
            "username": "SongYippee"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1773b1a3400bb299e1ac226948cda3762adfca0a",
          "message": "fix PluginDaemonInternalServerError: no available node, plugin runtime not found (#549)\n\n* fix PluginDaemonInternalServerError: no available node, plugin runtime not found\n\nFix the bug where after a plugin is successfully upgraded, new requests result in the plugin daemon service responding with \"no available node, plugin runtime not found\".\r\n\r\nThe root cause is that when the plugin is upgraded successfully, the corresponding value in Redis is not updated. Consequently, when a new request arrives, it reads the outdated plugin version from Redis and fails to locate the correct runtime.\n\n* raise error if failed",
          "timestamp": "2025-12-22T18:40:57+08:00",
          "tree_id": "8701c311a749d8270d561836fca4ace0527984fd",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1773b1a3400bb299e1ac226948cda3762adfca0a"
        },
        "date": 1766400195962,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.52,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.52,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf9e6e9b9b7a97bccee21d14d6733028bdd49b36",
          "message": "chore: init listener first avoid panic error (#548)",
          "timestamp": "2025-12-22T18:41:13+08:00",
          "tree_id": "294693b1581c273984bbb7e6c9f39ff9adaaed2a",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/bf9e6e9b9b7a97bccee21d14d6733028bdd49b36"
        },
        "date": 1766400212378,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 31.14,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 31.14,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ca3d00229e71ac02518d52709680f6b83a6ef7b5",
          "message": "Feat/Implement structured logging and Trace ID propagation (#552)\n\n* use slog instead of log package and format to new log schema\n\n* update the environment name to LOG_OUTPUT_FORMAT\n\n* add the env to .env.example\n\n* fix log reference error\n\n* change the order of milldlewares\n\n* delete unused code\n\n* fix the concurrently session potential race condition\n\n* fix the log format in tests\n\n* update the duplicate code\n\n* refactor: convert log functions to slog structured format\n\n- Change log.Error/Info/Warn/Debug/Panic to accept msg + key-value pairs\n- Remove printf-style formatting from log functions\n- Update log calls in internal/cluster, internal/db, internal/core/session_manager\n- Remove unused 'initialized' variable from log package\n- Remaining files will be updated in follow-up commits\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>\n\n* refactor: update all log call sites to use slog structured format\n\nConvert all log.Error, log.Info, log.Warn, log.Debug, and log.Panic\ncalls from printf-style formatting to slog key-value pairs.\n\nBefore: log.Error(\"failed to do something: %s\", err.Error())\nAfter:  log.Error(\"failed to do something\", \"error\", err)\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>\n\n* refactor: update cmd/ log calls to use slog structured format\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>\n\n* feat: implement GnetLogger for structured logging in gnet\n\n* refactor: remove deprecated log visibility functions and related calls\n\n* feat: enhance session management with trace and identity context propagation\n\n* feat: implement serverless transaction handler and writer for plugin runtime\n\n* refactor: rename context field to traceCtx in RealBackwardsInvocation\n\n---------\n\nCo-authored-by: Claude Opus 4.5 <noreply@anthropic.com>\nCo-authored-by: Yeuoly <admin@srmxy.cn>",
          "timestamp": "2025-12-30T11:00:48+08:00",
          "tree_id": "909458d7f2d3e351563a2cfe3b9c9458ca7907f4",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ca3d00229e71ac02518d52709680f6b83a6ef7b5"
        },
        "date": 1767063791218,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.89,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.89,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25f20f86928fa8357ae9ca5a033df52070e9e21c",
          "message": "fix: update redis dependency to v9.6.3 for security improvements (#554)",
          "timestamp": "2026-01-02T18:54:01+08:00",
          "tree_id": "e2861d312bc7ab088ae065b302e9a80f5fa487b7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/25f20f86928fa8357ae9ca5a033df52070e9e21c"
        },
        "date": 1767351386895,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.94,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.94,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d1c3abb581f7f6ee520a281010f5fdc66f51594",
          "message": "fix: update busybox installation in Dockerfile for improved security (#555)",
          "timestamp": "2026-01-02T18:54:13+08:00",
          "tree_id": "2680c802e97fbd1a954a0d13ca3a3a75d6bc6033",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0d1c3abb581f7f6ee520a281010f5fdc66f51594"
        },
        "date": 1767351404424,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.69,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.69,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d58d6cb5e26f05a16d4b78de764d4e9b13cefb39",
          "message": "fix: add server_host force listen to ipv4 (#566)",
          "timestamp": "2026-01-12T19:00:58+08:00",
          "tree_id": "f548d967c771cf949ca62f002b04e5dc8d291bf0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d58d6cb5e26f05a16d4b78de764d4e9b13cefb39"
        },
        "date": 1768215802129,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.8,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.8,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "Stream_2@qq.com",
            "name": "Stream",
            "username": "Stream29"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91c5db64b5c25b3d1a751307f985ce34ab91d3c9",
          "message": "feat: prioritize `pyproject.toml` when installing plugin dependencies (#557)\n\n* feat: prioritize `pyproject.toml` when installing plugin dependencies\n\n* refactor: rename variable for clarity in SDK version extraction logic\n\n* refactor: use local_runtime.ConstructPluginRuntime\n\n* refactor: use local_runtime.ConstructPluginRuntime\n\n* refactor: fail when uv not found\n\n* refactor: use more realistic test plugin data\n\n* refactor: don't accept dependencyFileType other than pyprojectTomlFile and requirementsTxtFile\n\n* refactor: use type-safe constant to replace hard-coded string\n\n* refactor: use factory function of LocalPluginRuntime",
          "timestamp": "2026-01-13T12:52:41+08:00",
          "tree_id": "eec093577cbec806debd6145fa577b68120a32e8",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/91c5db64b5c25b3d1a751307f985ce34ab91d3c9"
        },
        "date": 1768280105731,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 31.18,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 31.18,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "oscaner1997@gmail.com",
            "name": "Oscaner Miao",
            "username": "Oscaner"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2be1f651a96350a32ba3545dec40fe3657a95086",
          "message": "feat(#450): add Redis SSL/TLS configuration support (#558)\n\n* feat(#450): add Redis SSL/TLS configuration support\n\nAdd comprehensive SSL/TLS support for Redis connections with configurable certificate verification modes. Introduces new environment variables for SSL configuration including REDIS_USE_SSL, REDIS_SSL_CERT_REQS (supporting CERT_NONE, CERT_OPTIONAL, CERT_REQUIRED), and REDIS_SSL_CA_CERTS for custom CA certificates.\n\nChanges:\n- Add Redis SSL configuration options to .env.example\n- Implement RedisTLSConfig() method to build tls.Config based on environment settings\n- Pass TLS config to both standard Redis and Sentinel mode initializers\n- Support custom CA certificate loading and verification modes\n- Set minimum TLS version to 1.2 for security\n- Minor whitespace cleanup in existing config comments\n\nThis enables secure Redis connections in production environments with flexible certificate verification options.\n\n* fix(#450): prevent reference cycle in TLS config and simplify SSL setup\n\n- Capture only RootCAs in VerifyConnection closure to avoid retaining\n  entire tlsConf and potential reference cycles\n- Remove redundant nil checks for tlsConf in Redis client initialization\n  since tlsConf is guaranteed to be non-nil when useSsl is true\n- Update comments to reflect actual behavior and constraints\n\n* fix(#450): improve Redis TLS certificate verification logic for optional certificates\n\n* fix(#450): simplify Redis TLS certificate verification logic for optional and required certificates\n\n* docs(#450): add note for CA certificate file path in Redis SSL configuration\n\n* test(#450): add comprehensive tests for Redis TLS configuration\n\n* fix(#450): enhance Redis SSL configuration documentation and enforce CA cert requirement\n\n* fix(#450): add nil TLS parameter to InitRedisClient calls in tests\n\nUpdate all InitRedisClient function calls across test files to include the new nil parameter for TLS configuration. This change maintains backward compatibility by explicitly passing nil for TLS settings in non-TLS test scenarios.\n\n* fix(#450): add default TLS configuration for Redis client when no tlsConf is provided",
          "timestamp": "2026-01-13T16:27:16+08:00",
          "tree_id": "0a03c4b13ddb2dda4230a4a639f716c8e5aba9ed",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2be1f651a96350a32ba3545dec40fe3657a95086"
        },
        "date": 1768292978756,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.42,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.42,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e8f8f17f1ae21fc3cdd071887d8129a2bea1bd28",
          "message": "feat: add redis distribute lock (#564)\n\n* feat: add redis distribute lock\n\n* refactor: use structured logging for python env\n\n---------\n\nCo-authored-by: Yeuoly <admin@srmxy.cn>",
          "timestamp": "2026-01-15T17:06:02+08:00",
          "tree_id": "d44bee9282f3b508ddb04ecf2f2d8f48eab0ec7e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/e8f8f17f1ae21fc3cdd071887d8129a2bea1bd28"
        },
        "date": 1768468111489,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 31.24,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 31.24,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45712896+Yeuoly@users.noreply.github.com",
            "name": "Yeuoly",
            "username": "Yeuoly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23a4662e65a2bdeb7e7731a9081e6ba545f9838a",
          "message": "feat: add retry mechanism for serverless invocation on 502 errors (#569)\n\n* feat: add retry mechanism for serverless invocation on 502 errors\n\n- Add MAX_SERVERLESS_RETRY_TIMES config (default: 3) for configurable retry attempts\n- Implement exponential backoff retry logic (500ms, 1s, 2s, ...) for 502 Bad Gateway errors\n- Only retry on 502 status code as it indicates transient AWS Lambda gateway issues\n- Add comprehensive test suite with 11 test cases covering all retry scenarios\n- Ensure proper HTTP response body cleanup on retries to prevent resource leaks\n\n* refactor: simplify retry logic and error handling in serverless invocation\n\n* fix: max time\n\n* fix: test",
          "timestamp": "2026-01-20T16:46:39+08:00",
          "tree_id": "452b8a8a521bff0d46eec0537ef257d465a83fe2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/23a4662e65a2bdeb7e7731a9081e6ba545f9838a"
        },
        "date": 1768898918087,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.28,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.28,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "777abb7826ba50d7a0a8d6a1f544781549eac2a1",
          "message": "fix: fix missing .venv can not self healing (#579)",
          "timestamp": "2026-01-23T22:19:11+08:00",
          "tree_id": "8ce03604d715ea942a1d278f34d6bff9148b897c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/777abb7826ba50d7a0a8d6a1f544781549eac2a1"
        },
        "date": 1769178096197,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.57,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.57,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35825a7925b2bf82918e0817a881c8e68552cef6",
          "message": "feat: support opentelemetry (#583)",
          "timestamp": "2026-01-27T13:36:13+08:00",
          "tree_id": "50a3ac0308d48cdd4f4d3ad573c5ed04f4503d82",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/35825a7925b2bf82918e0817a881c8e68552cef6"
        },
        "date": 1769492350345,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.59,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "927238125 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.59,
            "unit": "ns/op",
            "extra": "927238125 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "927238125 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "927238125 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f272e6c3fcd8a18c6ff571d7fcbfde857f63ef99",
          "message": "feat: install plugin should be idempotent (#576)\n\n* feat: install plugin should be idempotent\n\n* chore: add new test",
          "timestamp": "2026-01-27T16:28:23+08:00",
          "tree_id": "e0f1032ea6338c0d91e2dae777969a8d88ed58d2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f272e6c3fcd8a18c6ff571d7fcbfde857f63ef99"
        },
        "date": 1769502638571,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.69,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "977390448 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.69,
            "unit": "ns/op",
            "extra": "977390448 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "977390448 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "977390448 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0917707477c0ac2f8e33315a15f801f916d4098a",
          "message": "bump alpine and golang version in dockerfile (#605)\n\n* bump alpine and golang version in docker file\n\n* update golang base image",
          "timestamp": "2026-02-09T11:45:58+08:00",
          "tree_id": "ea705faf4609cef48dca7a1cd74cbda405fd8cef",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0917707477c0ac2f8e33315a15f801f916d4098a"
        },
        "date": 1770608924772,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.24,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "941330604 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.24,
            "unit": "ns/op",
            "extra": "941330604 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "941330604 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "941330604 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fe1c8fe0ee8a9f9e12e4ae0fa2addc1378ae9d0",
          "message": "fix: write correct error structure (#611)",
          "timestamp": "2026-02-14T10:17:37+08:00",
          "tree_id": "10d69dbe0b19b4e3b1770a68150654706abbf9b7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5fe1c8fe0ee8a9f9e12e4ae0fa2addc1378ae9d0"
        },
        "date": 1771035622733,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.19,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "935170479 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.19,
            "unit": "ns/op",
            "extra": "935170479 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "935170479 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "935170479 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "Stream_2@qq.com",
            "name": "Stream",
            "username": "Stream29"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "da9b7ae7ce7bd351cdbbf1df2b02353fe8b32b41",
          "message": "chore: add logging for session and redis (#614)",
          "timestamp": "2026-02-14T15:52:45+08:00",
          "tree_id": "c49318f0480298c09f98f8dc636dcf21fa27c3a7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/da9b7ae7ce7bd351cdbbf1df2b02353fe8b32b41"
        },
        "date": 1771055732407,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 35.52,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 35.52,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72288c38e83402fea1bcc2d8cffcb938e39ac52f",
          "message": "fix: ZIP files always use forward slashes / regardless of the operating system (#616)",
          "timestamp": "2026-02-27T16:53:07+08:00",
          "tree_id": "923a7066df8cc5cd303faf3b06f9ae4fce39e4c7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/72288c38e83402fea1bcc2d8cffcb938e39ac52f"
        },
        "date": 1772182559503,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.5,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "935354570 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.5,
            "unit": "ns/op",
            "extra": "935354570 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "935354570 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "935354570 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8c48a16975f99ebdb6c8e8d33738e254f6cf79f",
          "message": "fix: fix install context is not right (#613)",
          "timestamp": "2026-03-02T01:06:53+08:00",
          "tree_id": "885610b1e03f756ea449ea982bf47c1e9fa9347c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c8c48a16975f99ebdb6c8e8d33738e254f6cf79f"
        },
        "date": 1772384982198,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.91,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "955996783 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.91,
            "unit": "ns/op",
            "extra": "955996783 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "955996783 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "955996783 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f96a0f19619a00070f299c48f9cba64035b40c93",
          "message": "bump otel package from 1.39.0 to 1.41.0 (#618)",
          "timestamp": "2026-03-04T10:25:25+08:00",
          "tree_id": "7992685d951f47c70336f62d07e768de5b5b91dd",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f96a0f19619a00070f299c48f9cba64035b40c93"
        },
        "date": 1772591302463,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.73,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "922720344 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.73,
            "unit": "ns/op",
            "extra": "922720344 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "922720344 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "922720344 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07815fd34cc823e9eba0964dfb217ca25822d275",
          "message": "fix: fix lru miss init (#622)\n\n* fix: fix lru miss init\n\n* fix: gemini review\n\n---------\n\nCo-authored-by: Stream <Stream_2@qq.com>",
          "timestamp": "2026-03-04T12:30:25+08:00",
          "tree_id": "b84b539a776fd6feaf233b1e2d7d3ea3e62d65d7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/07815fd34cc823e9eba0964dfb217ca25822d275"
        },
        "date": 1772598759738,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.81,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "947457804 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.81,
            "unit": "ns/op",
            "extra": "947457804 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "947457804 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "947457804 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "Stream_2@qq.com",
            "name": "Stream",
            "username": "Stream29"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "752cfbdf6a1c286a23ab5592170fbcdf477e1009",
          "message": "fix: align index with SaaS (#617)",
          "timestamp": "2026-03-04T18:13:36+08:00",
          "tree_id": "ce4d8b9411f3f0b4242d0d50371a407bf1625932",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/752cfbdf6a1c286a23ab5592170fbcdf477e1009"
        },
        "date": 1772619356640,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 39.46,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "913872544 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 39.46,
            "unit": "ns/op",
            "extra": "913872544 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "913872544 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "913872544 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4314b8f1ee34d90ec9d7f1e12f4c150cbb76b9cb",
          "message": "fix: synchronize remote debugging plugins across cluster nodes (#589)\n\nRemote debugging plugins were not being synchronized across cluster nodes,\ncausing \"no plugin available nodes found\" errors when trying to invoke\nplugins from different nodes.\n\n1. **Remote debugging plugins not registered to cluster** - The\n   `ClusterTunnel` notifier was not being added to ControlPanel\n2. **Plugin ID inconsistency** - Remote plugins used different plugin_id\n   formats during installation vs. querying\n3. **Non-idempotent registration** - `RegisterPlugin` failed on reconnection\n   with \"plugin has been registered\" error\n\n- **internal/types/models/curd/atomic.go**:\n  - Unify plugin_id calculation for remote plugins (author/name without version)\n  - Remove plugin_id from plugin query conditions\n  - Clear old cache when plugin_id is updated\n\n- **internal/cluster/plugin.go**:\n  - Make `RegisterPlugin` idempotent by updating existing plugin instead\n    of returning error\n\n- **internal/core/control_panel/daemon.go**:\n  - Add cluster field to ControlPanel\n  - Add SetCluster() method for lazy cluster initialization\n\n- **internal/core/control_panel/server_debugger.go**:\n  - Register remote debugging plugins to cluster on connection\n  - Unregister from cluster on disconnection\n\n- **internal/core/plugin_manager/manager.go**:\n  - Add SetCluster() method to set cluster after initialization\n\n- **internal/server/server.go**:\n  - Call SetCluster() instead of AddClusterTunnel()\n\nOnly remote debugging plugins are synchronized across cluster nodes.\nLocal plugins run only on the node where they are installed and are\nnot registered to the cluster.\n\n- Error handling improvements using `errors.Is()` instead of `==`\n- Handle 404 for missing plugin assets gracefully\n- Handle already-installed debugging plugins gracefully\n\n- Remote debugging plugin can be invoked from any node in the cluster\n- Plugin reconnection works without errors\n- Cache invalidation works correctly when plugin_id changes",
          "timestamp": "2026-03-05T14:46:13+08:00",
          "tree_id": "14068473b8442555fc2b725de93abba2c8cb5dac",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/4314b8f1ee34d90ec9d7f1e12f4c150cbb76b9cb"
        },
        "date": 1772693314739,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.81,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "940966054 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.81,
            "unit": "ns/op",
            "extra": "940966054 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "940966054 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "940966054 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c100de86651fe979a700cc9a28e3fbebf78197c9",
          "message": "feat: add uv sync offline flag (#624)",
          "timestamp": "2026-03-05T15:26:47+08:00",
          "tree_id": "369c652fa0b3cbe91b19e42c2c186438f0c676a2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c100de86651fe979a700cc9a28e3fbebf78197c9"
        },
        "date": 1772695754533,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.91,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "944864476 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.91,
            "unit": "ns/op",
            "extra": "944864476 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "944864476 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "944864476 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9fe93f1f9eeebc6951ef89930aa3fa6be56291d",
          "message": "feat: plugin package clean command line (#584)",
          "timestamp": "2026-03-08T10:20:13+08:00",
          "tree_id": "c884fac12c13f20aca9a0d0ac3e1e1ebfd9cef16",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d9fe93f1f9eeebc6951ef89930aa3fa6be56291d"
        },
        "date": 1772936548479,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.41,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "940165580 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.41,
            "unit": "ns/op",
            "extra": "940165580 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "940165580 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "940165580 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "550346ed8139a7099c2dc306e6f27f1dae6f6c31",
          "message": "fix: fix instanceLocker repeat unlock (#620)",
          "timestamp": "2026-03-09T14:01:33+08:00",
          "tree_id": "b00788142d79e897bb6b90bf6f62dca69394a6b3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/550346ed8139a7099c2dc306e6f27f1dae6f6c31"
        },
        "date": 1773036255524,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.82,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "975818607 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.82,
            "unit": "ns/op",
            "extra": "975818607 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "975818607 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "975818607 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "Stream_2@qq.com",
            "name": "Stream",
            "username": "Stream29"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "82d29df1c43fc59c1b37589d10893d07a81656ef",
          "message": "fix: don't panic on env loading error (#629)",
          "timestamp": "2026-03-10T14:36:40+08:00",
          "tree_id": "efda18da6f4c342a70a4522a1ef5e0392af95126",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/82d29df1c43fc59c1b37589d10893d07a81656ef"
        },
        "date": 1773124771148,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.93,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "952231993 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.93,
            "unit": "ns/op",
            "extra": "952231993 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "952231993 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "952231993 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b58a5866f26edf6788e1cce9706ef75c63f8b34",
          "message": "Support simultaneous file and stdout logging via LOG_FILE (#594)\n\n* adding LOG_FILE to .env prevents logs from being output to both the file and stdout\n\n* update the logfile permission to 600",
          "timestamp": "2026-03-10T15:00:15+08:00",
          "tree_id": "106a349bbd0887bd15680eb24e171c036fa2dfa1",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1b58a5866f26edf6788e1cce9706ef75c63f8b34"
        },
        "date": 1773126186388,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.77,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "951337617 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.77,
            "unit": "ns/op",
            "extra": "951337617 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "951337617 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "951337617 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "beautyyuyanli@gmail.com",
            "name": "盐粒 Yanli",
            "username": "BeautyyuYanli"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c674859085dafad9fea5e9fa46d9298e578a2246",
          "message": "feat: support opaque_body in prompt messages (#585)\n\n* add message level and content level opaque_body\n\n* refactor: make PromptMessage unmarshal type-safe",
          "timestamp": "2026-03-11T16:41:06+08:00",
          "tree_id": "164665ee78791be2451cc41ee3c631650867055c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c674859085dafad9fea5e9fa46d9298e578a2246"
        },
        "date": 1773218631438,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.53,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "980031496 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.53,
            "unit": "ns/op",
            "extra": "980031496 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "980031496 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "980031496 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "euxx@users.noreply.github.com",
            "name": "eux",
            "username": "euxx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "afd12a2d65cdacff0e70aa9fee84590027bf48ba",
          "message": "fix: upgrade plugin fails when new version declaration is not yet in DB (#625)\n\n* fix: upgrade fails when new version declaration not in daemon DB\n\nThe UpgradePlugin service called CombinedGetPluginDeclaration for the\nnew version before checking whether it was already installed. Since the\nnew version had never been downloaded, models.PluginDeclaration had no\nrecord for it, causing an immediate InternalServerError(\"plugin not\nfound\") before any download attempt.\n\nFix: check models.Plugin existence first. Sync path (new version\nalready in DB) fetches the declaration up-front as before. Async path\nstarts the download with NewDeclaration=nil and fetches it from DB\ninside ProcessUpgradeJob after PluginInstallEventDone fires (at which\npoint packages.go has written the record).\n\n* test: add unit tests for resolveNewDeclaration in ProcessUpgradeJob",
          "timestamp": "2026-03-11T19:21:50+08:00",
          "tree_id": "3afe4fa3b9973d4c473baa22570389cd92647e41",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/afd12a2d65cdacff0e70aa9fee84590027bf48ba"
        },
        "date": 1773228279748,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.46,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "959779015 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.46,
            "unit": "ns/op",
            "extra": "959779015 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "959779015 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "959779015 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "916125788@qq.com",
            "name": "zyssyz123",
            "username": "zyssyz123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "128338710681ed8482e6ac21b41acf79093bb81f",
          "message": "add source for plugin task query api (#628)",
          "timestamp": "2026-03-13T13:44:33+08:00",
          "tree_id": "4f951037320816f9740841afdd26da0b415fc800",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/128338710681ed8482e6ac21b41acf79093bb81f"
        },
        "date": 1773380847649,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.78,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "954840217 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.78,
            "unit": "ns/op",
            "extra": "954840217 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "954840217 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "954840217 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "898ae3d3026c673ab8378bc392062eab04dc14f2",
          "message": "fix: remote plugin connect and disconnect find plugin failed (#632)",
          "timestamp": "2026-03-13T14:38:39+08:00",
          "tree_id": "c01bbc8c16359df10cf60af1bc579964ac74efe0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/898ae3d3026c673ab8378bc392062eab04dc14f2"
        },
        "date": 1773384082209,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.72,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "973139985 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.72,
            "unit": "ns/op",
            "extra": "973139985 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "973139985 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "973139985 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "947666385@qq.com",
            "name": "Weichun.Wang",
            "username": "weichun-wang"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8788e44141cb871554902b0c09093faa6c90d128",
          "message": "fix: remove internal .env loading from plugin daemon (#608)\n\n* fix: make dotenv loading optional and configurable\n\n* refactor: replace dotenv magic strings with constants\n\n* fix: remove internal dotenv loading\n\n* chore: restore unrelated dependency changes after rebase",
          "timestamp": "2026-03-16T08:41:21+08:00",
          "tree_id": "21f010c3f5265f8591b106b11e1909583bb164dd",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/8788e44141cb871554902b0c09093faa6c90d128"
        },
        "date": 1773621851382,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.71,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "933485011 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.71,
            "unit": "ns/op",
            "extra": "933485011 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "933485011 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "933485011 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "849912523b6a9e6f1c5b5bbf52d646758aca4a4f",
          "message": "fix: fix address already use (#634)",
          "timestamp": "2026-03-16T21:15:24+08:00",
          "tree_id": "5feed023edb3cf1af4e0826889a2ef4a6937d3b6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/849912523b6a9e6f1c5b5bbf52d646758aca4a4f"
        },
        "date": 1773667097920,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 39.37,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "917981440 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 39.37,
            "unit": "ns/op",
            "extra": "917981440 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "917981440 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "917981440 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "Stream_2@qq.com",
            "name": "Stream",
            "username": "Stream29"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fcc3467bb6aa9ca1c24cbcd60af57564df15c84c",
          "message": "feat: add OpenTelemetry metrics for plugin invocations (#637)",
          "timestamp": "2026-03-17T10:20:43+08:00",
          "tree_id": "91bf9dfdbcd08e30505a5565cc90230b25e038d2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/fcc3467bb6aa9ca1c24cbcd60af57564df15c84c"
        },
        "date": 1773714213038,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.56,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "933537410 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.56,
            "unit": "ns/op",
            "extra": "933537410 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "933537410 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "933537410 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a82c02fb054ce261f07f9f54a700fd0f1b3e3641",
          "message": "fix: fix plugin upgrade use context (#639)",
          "timestamp": "2026-03-18T13:04:03+08:00",
          "tree_id": "3895bd31bab4a16f4e99c3b7f2aed9af65659354",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a82c02fb054ce261f07f9f54a700fd0f1b3e3641"
        },
        "date": 1773810412021,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.66,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "951440394 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.66,
            "unit": "ns/op",
            "extra": "951440394 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "951440394 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "951440394 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "afad84d8adb2d5d8b300b605972c16344a4524cd",
          "message": "feat: plugin unregister clean cache immediatly (#636)",
          "timestamp": "2026-03-18T13:48:44+08:00",
          "tree_id": "6faa86dcff0c04ef6bc5d97d5409293ff45e880b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/afad84d8adb2d5d8b300b605972c16344a4524cd"
        },
        "date": 1773813099529,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.79,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "956902344 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.79,
            "unit": "ns/op",
            "extra": "956902344 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "956902344 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "956902344 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "59ac5e630f6b233f134a45267112700dfe86f9e0",
          "message": "fix: fix uv offline set position (#644)",
          "timestamp": "2026-03-19T15:26:00+08:00",
          "tree_id": "95f99bc5837c3cdbc562b2dc0439cb9f99745f97",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/59ac5e630f6b233f134a45267112700dfe86f9e0"
        },
        "date": 1773905336274,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.41,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "943780904 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.41,
            "unit": "ns/op",
            "extra": "943780904 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "943780904 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "943780904 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ae057ce10011919573f6080d8a8d5c8ded7e93d",
          "message": "fix: fix trace ctx should not be overwrite (#648)",
          "timestamp": "2026-03-20T13:08:18+08:00",
          "tree_id": "3158642cde0f7cad634a0e6889c4fb0d8d2906a0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1ae057ce10011919573f6080d8a8d5c8ded7e93d"
        },
        "date": 1773983466478,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 38.86,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "941580810 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 38.86,
            "unit": "ns/op",
            "extra": "941580810 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "941580810 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "941580810 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3281328128@qq.com",
            "name": "James Sun",
            "username": "shootercheng"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e709d265a5ce09fc5b96c355219e5908564af395",
          "message": "feat: Configure GORM log level settings (#652)\n\n* feat : gorm log level config\n\n* feat : gorm log level config",
          "timestamp": "2026-03-24T10:39:21+08:00",
          "tree_id": "ed34b895c2538c63d5aa29d3599fe36fc28e7bd5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/e709d265a5ce09fc5b96c355219e5908564af395"
        },
        "date": 1774320129724,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 37.78,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "954836712 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 37.78,
            "unit": "ns/op",
            "extra": "954836712 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "954836712 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "954836712 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daisuke.mino@gmail.com",
            "name": "Daisuke Mino",
            "username": "minodisk"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f5e745a1a14872d53f4284bb0840370a59ad9650",
          "message": "fix: accept plugin_unique_identifier from query params for DecodePluginFromIdentifier (#593)\n\nChanged the struct tag from `json:` to `form:` for PluginUniqueIdentifier field\nin DecodePluginFromIdentifier handler. This allows the parameter to be bound\nfrom query string instead of JSON body.\n\nThis is consistent with similar GET endpoints (FetchPluginManifest,\nFetchPluginFromIdentifier) which already use `form:` tags.\n\nThe change is needed because:\n- GET requests with body are rejected by some HTTP intermediaries (e.g., Cloud Run)\n- HTTP standards state that GET request body has no defined semantics\n- Query parameters are the appropriate way to pass data in GET requests\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-authored-by: Claude Opus 4.5 <noreply@anthropic.com>",
          "timestamp": "2026-03-24T10:44:33+08:00",
          "tree_id": "79977538e47ac407ffd99e5ab4e9a271bbf2915e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f5e745a1a14872d53f4284bb0840370a59ad9650"
        },
        "date": 1774320437188,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.47,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.47,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zhangxin@dify.ai",
            "name": "Xin Zhang",
            "username": "zhangx1n"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a638bcc59628de1db99451c0dbedea688ce2a876",
          "message": "chore: bump grpc to v1.79.3 and x/net to v0.51.0 (#655)\n\n* chore: bump grpc to v1.79.3 and x/net to v0.51.0\n\n* chore: update golang version to 1.25.8 in Dockerfiles",
          "timestamp": "2026-03-25T11:59:52+08:00",
          "tree_id": "1a25b3315aea8d2ee85b3c3c1b55bdc0d32a24e0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a638bcc59628de1db99451c0dbedea688ce2a876"
        },
        "date": 1774411365674,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.96,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.96,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kuro664@gmail.com",
            "name": "kurokobo",
            "username": "kurokobo"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "778fb254f12ba2c2bfce1499bb792f6c8441eae7",
          "message": "revert: \"feat: add uv sync offline flag (#624)\" and \"fix: fix uv offline set position (#644)\" (#651)\n\n* Revert \"fix: fix uv offline set position (#644)\"\n\nThis reverts commit 59ac5e630f6b233f134a45267112700dfe86f9e0.\n\n* Revert \"feat: add uv sync offline flag (#624)\"\n\nThis reverts commit c100de86651fe979a700cc9a28e3fbebf78197c9.",
          "timestamp": "2026-03-25T20:52:59+08:00",
          "tree_id": "8aa48aaa8d22f01ca1d98d074cf99f90ebf2f9a2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/778fb254f12ba2c2bfce1499bb792f6c8441eae7"
        },
        "date": 1774443297845,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 29.59,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 29.59,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41041296+s4s7@users.noreply.github.com",
            "name": "Shoyo Ito",
            "username": "s4s7"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b8a221ec41b7d097e48fdaefa1bf1c14b3a930c",
          "message": "fix: hardcoded http scheme in Dify-Hook-Url (#656)\n\n* Update Dify-Hook-Url handling to support dynamic scheme when empty\n\n* add HeaderDifyHookURL const\n\n* add Dify-Hook-Url handling tests\n\n* fix error handling",
          "timestamp": "2026-03-25T20:57:01+08:00",
          "tree_id": "342c55cb9a66cfae2dbb84aceb996d6a42d7660f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9b8a221ec41b7d097e48fdaefa1bf1c14b3a930c"
        },
        "date": 1774443548862,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.38,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.38,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5cfc353884933530fc315f3d5485254d30e66a19",
          "message": "feat: add slim cli for local and remote plugin invocation (#630)\n\n* add slim command run plugin locally\n\n* add tests and remove unused code\n\n* handle more error",
          "timestamp": "2026-03-25T21:24:30+08:00",
          "tree_id": "8b04bc12456d669a885172300ff83f9339d3a1b6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5cfc353884933530fc315f3d5485254d30e66a19"
        },
        "date": 1774445189067,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 29.63,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 29.63,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3281328128@qq.com",
            "name": "James Sun",
            "username": "shootercheng"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a68342b014a6fa2b0c22333b73bd8defe2ec8f8b",
          "message": "fix : convert if {} else if {}  code to switch-case statements. (#657)",
          "timestamp": "2026-03-27T11:55:51+08:00",
          "tree_id": "d6b48ea7c8632d7bf2164fe5fc2d7d80354a397a",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a68342b014a6fa2b0c22333b73bd8defe2ec8f8b"
        },
        "date": 1774583874266,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.51,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.51,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3281328128@qq.com",
            "name": "James Sun",
            "username": "shootercheng"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2500c2022db2f746a37615ac3d7396d547ee57ee",
          "message": "fix:  https://github.com/langgenius/dify-plugin-daemon/issues/658 (#659)\n\n* fix:  Fix the issue of the program getting stuck when starting. Add a MySQL connection timeout configuration\n\n* refactoring the DSN query string construction to use net/url.Values~\n\n* fix : Add unit support for mysql database connection timeout configuration items",
          "timestamp": "2026-03-29T19:33:53+08:00",
          "tree_id": "f463e297eb7896903a0260fae5a086a7666eb49d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2500c2022db2f746a37615ac3d7396d547ee57ee"
        },
        "date": 1774784154633,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 30.2,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 30.2,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3281328128@qq.com",
            "name": "James Sun",
            "username": "shootercheng"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f75a4e3d8a690fe090936a4c6297246b5c2d480",
          "message": "feat : Add command line startup instructions (#660)\n\n* feat : Add command line startup instructions\n\n* Update README.md\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n* feat : update readme\n\n---------\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-30T14:05:40+08:00",
          "tree_id": "44067c0780bec0d6c36915bdd879ab69e78d9539",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0f75a4e3d8a690fe090936a4c6297246b5c2d480"
        },
        "date": 1774850903974,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 29.62,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 29.62,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3e9ffd8320ecb969c7709c361642b7a12b011d2",
          "message": "feat: auto use uv --frozen when there is a uv.lock file (#663)",
          "timestamp": "2026-03-30T14:08:21+08:00",
          "tree_id": "9f3ae60367efd817b0de13cf900f262addc19d46",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f3e9ffd8320ecb969c7709c361642b7a12b011d2"
        },
        "date": 1774851062146,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 29.43,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 29.43,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a722a22ed0719ef7cec86a05c84dafc801d566e",
          "message": "refactor: remove unused code and deprecated features (#422)\n\n* clean up unused code\n\n* fix sign_with_key test",
          "timestamp": "2026-03-30T14:36:12+08:00",
          "tree_id": "53e9d4afc1660a97dc6b5fd389a5269a3ae7693a",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2a722a22ed0719ef7cec86a05c84dafc801d566e"
        },
        "date": 1774852745520,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 29.74,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 29.74,
            "unit": "ns/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90c5939450ca267a9c5c099f8f86ecee8321376a",
          "message": "feat: remote plugin disconnect clean the plugin cache (#667)",
          "timestamp": "2026-03-31T21:37:42+08:00",
          "tree_id": "b8c8490ffaee3588b96700541b08766acef4e7ca",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/90c5939450ca267a9c5c099f8f86ecee8321376a"
        },
        "date": 1774964437274,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 36.99,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "991412737 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 36.99,
            "unit": "ns/op",
            "extra": "991412737 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "991412737 times\n4 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "991412737 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4d5b3328a200325327a5ddd34714ce3b4d6847ab",
          "message": "fix: fix bench job failed (#721)",
          "timestamp": "2026-04-30T09:57:54+08:00",
          "tree_id": "4335ef18e5255b759d526d63be24487903679e79",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/4d5b3328a200325327a5ddd34714ce3b4d6847ab"
        },
        "date": 1777514385224,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.93,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.93,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c766fc3e3d0743503dbcec9bbc26d75745758cc",
          "message": "chore: upgrade golang to 1.26.2 (#723)",
          "timestamp": "2026-05-06T16:46:13+08:00",
          "tree_id": "c46cdc9c52c59e77a47763f186b772da18dbe58c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0c766fc3e3d0743503dbcec9bbc26d75745758cc"
        },
        "date": 1778057333155,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.63,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.63,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a1ebc173ba7243e86863b27907d1daabdde6a32",
          "message": "fix: fix cve issue (#727)",
          "timestamp": "2026-05-07T11:14:10+08:00",
          "tree_id": "43d96bdec428d27c68140ba8aa356218f4d3f0a3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0a1ebc173ba7243e86863b27907d1daabdde6a32"
        },
        "date": 1778123790752,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.27,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.27,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae092cae94b9ad314a533871109eec18156bdaf8",
          "message": "feat: add subcommand extract to slim (#716)\n\n* feat: add subcommand extract to slim\n\n* add download logic when extract\n\n* Update pkg/slim/extract.go\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>\n\n* build and upload slim binrary when release\n\n---------\n\nCo-authored-by: gemini-code-assist[bot] <176961590+gemini-code-assist[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-07T12:33:12+08:00",
          "tree_id": "624e0f22b9f4c0a472b5c2ea0047e50b1f4692c0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/ae092cae94b9ad314a533871109eec18156bdaf8"
        },
        "date": 1778128547032,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.36,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.36,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9c500812fb91c55afffbd04d2b36029d15b54e88",
          "message": "fix: fix remote install plugin id inconsistent plugin_id format (#731)\n\n* fix: fix remote install plugin id inconsistent plugin_id format\n\n* fix: fix review comment",
          "timestamp": "2026-05-11T10:47:36+08:00",
          "tree_id": "45953216603aef00a89275987752d1fe25f023da",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9c500812fb91c55afffbd04d2b36029d15b54e88"
        },
        "date": 1778467769057,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.21,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.21,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4495e172a150a4040169ed1c8dd6a3a74b40c3c1",
          "message": "feat: support bos as plugin storage (#735)",
          "timestamp": "2026-05-15T13:30:28+08:00",
          "tree_id": "30ae259282a1262e237b558f50d67cac2d0a9a07",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/4495e172a150a4040169ed1c8dd6a3a74b40c3c1"
        },
        "date": 1778823168841,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.29,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.29,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "laipz8200@outlook.com",
            "name": "-LAN-",
            "username": "laipz8200"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4ba22631f99dd174671a4faa6a1d401b886fbd1",
          "message": "fix: avoid persisting invalid plugin upload artifacts (#739)",
          "timestamp": "2026-05-17T16:21:21+08:00",
          "tree_id": "9134fd101455c4b9d08c3767c6b923528025b70e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/e4ba22631f99dd174671a4faa6a1d401b886fbd1"
        },
        "date": 1779006193400,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.71,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.71,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6b1510814fec6d488498e412a69f78ead8f7e496",
          "message": "chore: bump dep versions (#740)",
          "timestamp": "2026-05-18T09:12:13+08:00",
          "tree_id": "cd26ce5f336ad7dcdb8d3e5b4038ddfe2d35c1f7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6b1510814fec6d488498e412a69f78ead8f7e496"
        },
        "date": 1779066887817,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.82,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.82,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb3c56e6fdd42c49ffb4e1bcf137af60fb8a2ca3",
          "message": "fix: fix delete plugin also delete record in plugin_declarations (#738)\n\n* fix: fix delete plugin also delete record in plugin_declarations\n\n* chore: clean redis cache",
          "timestamp": "2026-05-18T15:29:07+08:00",
          "tree_id": "01adb3f7d97824ece463d735a4170ba0f584ff77",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/eb3c56e6fdd42c49ffb4e1bcf137af60fb8a2ca3"
        },
        "date": 1779089469182,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.44,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.44,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ed6362cfab4fd937187c4f1aa54ec049bdb3f80",
          "message": "feat: /install/tasks support singleflight (#675)",
          "timestamp": "2026-05-19T13:25:01+08:00",
          "tree_id": "50c6043e70442d29cf3ddf2b2b97c05b67c290e0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5ed6362cfab4fd937187c4f1aa54ec049bdb3f80"
        },
        "date": 1779168465830,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.53,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.53,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e09b973686e2c3a785a19aaa66f8f0c4f804814",
          "message": "chore: bump deps (#742)\n\n* chore: bump deps\n\n* use golang minor version",
          "timestamp": "2026-05-20T17:13:59+08:00",
          "tree_id": "afbde95eb76a41356c3fec015668ad16750d224e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/4e09b973686e2c3a785a19aaa66f8f0c4f804814"
        },
        "date": 1779268618309,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.46,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.46,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "827d1ce4a2f0b409b69569b19d26f009db8d3b35",
          "message": "feat: support plugin poll feature (#744)\n\n* feat: support plugin poll\n\n* fix: validate polling payloads\n\n---------\n\nCo-authored-by: WH-2099 <wh2099@pm.me>",
          "timestamp": "2026-05-21T23:45:57+08:00",
          "tree_id": "0e3931c61cb09834c83ba45055b36aba56c35314",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/827d1ce4a2f0b409b69569b19d26f009db8d3b35"
        },
        "date": 1779378485844,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.73,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.73,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3281328128@qq.com",
            "name": "James Sun",
            "username": "shootercheng"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "918ce6fe65d9bc5a335f221f72e3f1d04dc1a840",
          "message": "fix :  Plugin table missing for existing PLUGIN_INSTALLED_PATH (#748)\n\n* fix :  Plugin table missing for existing PLUGIN_INSTALLED_PATH\n\n* fix : Fix code review issues",
          "timestamp": "2026-06-01T14:26:49+08:00",
          "tree_id": "6be1691445d3448c43894d6bd81b71b3c9667e49",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/918ce6fe65d9bc5a335f221f72e3f1d04dc1a840"
        },
        "date": 1780295353540,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.5,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.5,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "52963600+GareArc@users.noreply.github.com",
            "name": "Xiyuan Chen",
            "username": "GareArc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b979ebbecd2b918afbff8038043a35ca668bd20a",
          "message": "fix: clean up ServerlessRuntime record and cache on plugin uninstall (#749)\n\n* fix: delete ServerlessRuntime record on plugin uninstall when refs reach zero\n\n* refactor: expose ClearServerlessRuntimeCache as public method on PluginManager\n\n* fix: clear serverless runtime cache on full plugin uninstall (ENG-474)\n\n* fix: clean up ServerlessRuntime record and cache on plugin upgrade when refs reach zero",
          "timestamp": "2026-06-01T14:32:13+08:00",
          "tree_id": "84c1d82cdaef4c103d2a961ff5d32822af920a1b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b979ebbecd2b918afbff8038043a35ca668bd20a"
        },
        "date": 1780295648333,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.66,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.66,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1ca1baeee67a51877d493cc414a910a60a867a6",
          "message": "fix: bump golang.org/x/crypto to v0.52.0 and golang.org/x/net to v0.55.0 to fix CVEs (#752)\n\n- golang.org/x/crypto: v0.51.0 -> v0.52.0 (fixes 13 CVEs: CVE-2026-39830~39835, CVE-2026-42508, CVE-2026-46595, CVE-2026-46597, CVE-2026-46598, CVE-2026-39827~39829)\n- golang.org/x/net: v0.54.0 -> v0.55.0 (fixes 6 CVEs: CVE-2026-39821, CVE-2026-25680, CVE-2026-42506, CVE-2026-42502, CVE-2026-27136, CVE-2026-25681)",
          "timestamp": "2026-06-03T13:47:44+08:00",
          "tree_id": "43b2effb2c853b8e6daf18d9589e34c341e718a3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a1ca1baeee67a51877d493cc414a910a60a867a6"
        },
        "date": 1780465808720,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.25,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.25,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e9c3cfb97ba8293a9483e1510fd1a5547f54491",
          "message": "perf: decrease mem cost (#757)",
          "timestamp": "2026-06-08T15:54:07+08:00",
          "tree_id": "21fb46148f2ff8dbfa1dc94dee31f7c433630099",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0e9c3cfb97ba8293a9483e1510fd1a5547f54491"
        },
        "date": 1780905364321,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.74,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.74,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "064f67d7073c647a85532b0bcfb29c978c8ce634",
          "message": "feat: support onboarding ui (#753)\n\n* feat: add ListPluginsByCategory\n\n* feat: install plugin api add optional current task response\n\n* Revert \"feat: install plugin api add optional current task response\"\n\nThis reverts commit bf16b5264e38ebaedbb8f14a610c63d20c853e28.",
          "timestamp": "2026-06-15T17:03:30+08:00",
          "tree_id": "8c7101c3417da4316e1c7481bb01f496e5d3b4e5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/064f67d7073c647a85532b0bcfb29c978c8ce634"
        },
        "date": 1781514332486,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 20.07,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 20.07,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "obelisk.reg+git@gmail.com",
            "name": "QuantumGhost",
            "username": "QuantumGhost"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d31389e38505777e32cc7e9cc9d0d0a777c0410",
          "message": "refactor!: Remove obsolete polling suspension fields from request protocol (#759)\n\n* Remove polling suspension fields\n\nAssisted-by: Codex:GPT-5.4\n\n* Tighten polling validation tests\n\nAssisted-by: Codex:GPT-5.4\n\n* Add polling payload shape regression test\n\nAssisted-by: Codex:GPT-5.4",
          "timestamp": "2026-06-17T07:24:17+08:00",
          "tree_id": "d57c509d328e2fb4d21f20faf14f37a2aea95867",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9d31389e38505777e32cc7e9cc9d0d0a777c0410"
        },
        "date": 1781652381255,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.71,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.71,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mail@yanli.one",
            "name": "盐粒 Yanli",
            "username": "BeautyyuYanli"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c7aa9f2d0ddbd25b5f2d9a3ad377b708f071eb2",
          "message": "feat: auto-detect pip mirror (#750)\n\n* feat: auto-detect pip mirror\n\n* fix: include pip mirror helper in server build\n\n* chore: clarify pip mirror auto-detect log\n\n* use latency based detection\n\n* improve documentation\n\n* make probe timeout configurable\n\n---------\n\nCo-authored-by: yunlu.wen <yunlu.wen@dify.ai>",
          "timestamp": "2026-06-23T11:34:16+08:00",
          "tree_id": "534c89e1553ec043fffb3602eb5c7e36a5c23c96",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2c7aa9f2d0ddbd25b5f2d9a3ad377b708f071eb2"
        },
        "date": 1782185779411,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.59,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.59,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54432d8a0a77dc6a29bc608918590a977ed46cf7",
          "message": "fix: fix remote debug can not redirect (#761)",
          "timestamp": "2026-06-23T21:47:22+08:00",
          "tree_id": "854a3bd259683ca86c05261c08e210960c717e75",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/54432d8a0a77dc6a29bc608918590a977ed46cf7"
        },
        "date": 1782222566577,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.8,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.8,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10d95d32ad9aba53decccad9289ca23b0b0fa5b5",
          "message": "fix: fix update plugin query plugin not use source (#763)\n\n* chore: log more detail about failed to get session info from cache\n\n* fix: fix update plugin query plugin not use source",
          "timestamp": "2026-07-02T11:32:33+08:00",
          "tree_id": "ebb686359d8c9a47b0599397ff0c57dca671aa77",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/10d95d32ad9aba53decccad9289ca23b0b0fa5b5"
        },
        "date": 1782963269414,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.48,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.48,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "15772650@qq.com",
            "name": "i晟",
            "username": "isheng-eqi"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4c7606333f5fe42fe91c93bd81a79c62b367220",
          "message": "fix: fallback to lowercase proxy env vars (http_proxy, https_proxy, no_proxy) (#767)\n\nCurrently plugin_daemon only reads HTTP_PROXY/HTTPS_PROXY/NO_PROXY in\nuppercase via envconfig. Many Linux environments set these in lowercase\n(http_proxy/https_proxy/no_proxy), causing plugin installation failures\nbehind proxies.\n\nThis adds a fallback in SetDefault() that reads lowercase variants when\nthe uppercase ones are empty.\n\nFixes #18752",
          "timestamp": "2026-07-06T11:28:25+08:00",
          "tree_id": "57fe273a978e98950173d53b698d5b9973a3ae36",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b4c7606333f5fe42fe91c93bd81a79c62b367220"
        },
        "date": 1783308610172,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.26,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.26,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "547607118@qq.com",
            "name": "Kevin9703",
            "username": "Kevin9703"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3b51c4d79c1c93f4015f4641e8a814ba52543007",
          "message": "fix(local-runtime): recover stopped plugin instances (#766)\n\n* fix(local-runtime): recover stopped plugin instances\n\n* fix(local-runtime): remove unnecessary stdin write lock\n\n---------\n\nCo-authored-by: Kevin9703 <Kevin9703@users.noreply.github.com>\nCo-authored-by: kevin.zhang <kevin.zhang@ximalaya.com>",
          "timestamp": "2026-07-06T14:34:21+08:00",
          "tree_id": "ef628b3f5287b78f1758eaaaecc8dd43415bf746",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3b51c4d79c1c93f4015f4641e8a814ba52543007"
        },
        "date": 1783319784164,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.53,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.53,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "100913391+crazywoola@users.noreply.github.com",
            "name": "Crazywoola",
            "username": "crazywoola"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d98785fcf31845202ff53326748c5023657fec4",
          "message": "feat(cli): align plugin init templates with marketplace review requirements (#769)\n\n* feat(cli): align plugin templates with marketplace review requirements\n\n- bump dify_plugin requirement to >=0.9.0,<0.10.0\n- fix README template rendering empty description ({{ .Description }} -> {{ .PluginDescription }})\n- turn PRIVACY.md into a structured privacy policy skeleton\n- add setup/usage sections and English-only notice to README templates (en, zh_Hans, ja_JP, pt_BR)\n- add marketplace submission checklist to GUIDE.md\n- warn when author name contains 'langgenius' or 'dify'\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* feat(cli): scaffold plugins with uv pyproject.toml instead of requirements.txt\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* fix(cli): restore privacy policy placeholder line in PRIVACY.md template\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* fix(cli): scaffold both requirements.txt and pyproject.toml, revert author warning\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-10T14:12:00+08:00",
          "tree_id": "d05b67f2cd537b841471d76b86cc60022c4d47d7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3d98785fcf31845202ff53326748c5023657fec4"
        },
        "date": 1783664044775,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.84,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.84,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "42c2228fbf4fd8b4a0d7d0290edc34c76bdfcb7f",
          "message": "fix: inject uv related environment variables (#770)",
          "timestamp": "2026-07-13T10:54:16+08:00",
          "tree_id": "2ba457367b57d82d436d163a80e6342865ed9b7e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/42c2228fbf4fd8b4a0d7d0290edc34c76bdfcb7f"
        },
        "date": 1783911389870,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.34,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.34,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53913724ab6c11ee21cacc4a21707244c519395e",
          "message": "feat: api /transaction support gzip (#772)",
          "timestamp": "2026-07-17T14:43:29+08:00",
          "tree_id": "91cc8e095ea16f3f122dcb20495bd7371bf68074",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/53913724ab6c11ee21cacc4a21707244c519395e"
        },
        "date": 1784270747851,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.4,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.4,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "14877f8f8b6dd63d3cec760411a875cc8e077547",
          "message": "fix: prefer debug runtime in serverless mode (#773)",
          "timestamp": "2026-07-20T17:58:19+08:00",
          "tree_id": "64739476e49e8c194cfd607958c6724bd8eb34f1",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/14877f8f8b6dd63d3cec760411a875cc8e077547"
        },
        "date": 1784541599311,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.5,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.5,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18da21827af33452f91b1ffeafd9fce5a3ccfaab",
          "message": "feat: support azure entraid for managed redis (#776)\n\n* feat: support azure mi\n\n* Potential fix for pull request finding\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2026-07-23T13:31:44+08:00",
          "tree_id": "f7d13e33cbfffbbb7cd49d78b8e04aa0fe2c87f9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/18da21827af33452f91b1ffeafd9fce5a3ccfaab"
        },
        "date": 1784784845484,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.64,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.64,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "466d6f8fcaa2ab3e37890beec85f3b78c76952e2",
          "message": "fix serverless runtime error propagation (#775)\n\n* fix: propagate serverless runtime errors\n\n* fix: detect invalid serverless responses\n\n* fix: include serverless runtime error message\n\n* refactor: simplify serverless error handling\n\n* refactor: reduce serverless error boilerplate",
          "timestamp": "2026-07-23T14:05:26+08:00",
          "tree_id": "3b94c3df6f877882a2a23d375d5db35e16ccc333",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/466d6f8fcaa2ab3e37890beec85f3b78c76952e2"
        },
        "date": 1784786839979,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.58,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.58,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "131922026+dosubot[bot]@users.noreply.github.com",
            "name": "dosubot[bot]",
            "username": "dosubot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a750cc9d896bc638a63f7d6f9efd2598bb541ed",
          "message": "docs: document Redis credential provider and Azure Entra ID auth (#777)\n\nCo-authored-by: dosubot[bot] <131922026+dosubot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-23T17:11:06+08:00",
          "tree_id": "855aa5a08fb1c4b78911ee82df7f4c6db66b6499",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2a750cc9d896bc638a63f7d6f9efd2598bb541ed"
        },
        "date": 1784797981043,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.82,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.82,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ca80b6dce1499aaf78cec1d5bea988e43ae6b54",
          "message": "fix: route cloud debug plugins to runtime owner (#779)",
          "timestamp": "2026-07-27T12:00:00+08:00",
          "tree_id": "2cf5156997d185177c1c9a7baf2024b6144bc766",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9ca80b6dce1499aaf78cec1d5bea988e43ae6b54"
        },
        "date": 1785124908733,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.75,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.75,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de244f79c033a92bd308a2f34b38efd15ee5911f",
          "message": "feat: serverless transcation add heartbeat (#782)",
          "timestamp": "2026-07-28T10:05:25+08:00",
          "tree_id": "2ffa72fd5f08f2c1ba2d66552fb19d04bd3d95b1",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/de244f79c033a92bd308a2f34b38efd15ee5911f"
        },
        "date": 1785204842124,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.86,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.86,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91ec1517d606061b300347a81e6af6c9d821110c",
          "message": "chore: upgrade quic-go to 0.59.1 (#785)",
          "timestamp": "2026-07-28T16:22:40+08:00",
          "tree_id": "7686abb4b5c8217dd621c2d8e4b0696f378adb89",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/91ec1517d606061b300347a81e6af6c9d821110c"
        },
        "date": 1785227092752,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.45,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.45,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "52963600+GareArc@users.noreply.github.com",
            "name": "Xiyuan Chen",
            "username": "GareArc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b66639aba65c62f6e6d4a5dba2cfea1400d67d7",
          "message": "feat(cache): cache the tenant model provider list in the daemon (#780)\n\n* fix(parser): let UnmarshalJson return slice payloads\n\nvalidator.Struct rejects any non-struct top-level value, so UnmarshalJson\nwith a slice T always failed before returning. Skip validation for slices\nalongside maps and strings.\n\nUnmarshalJsonBytes2Slice remains the variant that validates per element.\n\n* feat(cache): cache tenant model installations in the daemon\n\nDify caches the per-tenant model provider list, but enterprise installs\nplugins through the daemon directly, so Dify never learns its cache is\nstale and a newly assigned plugin stays invisible until the TTL expires.\n\nMove the cache to where the writes happen. ListModels now reads through a\nRedis hash keyed per tenant, with the page as the field so a single DEL\ndrops every cached page, and InstallPlugin/UninstallPlugin/UpgradePlugin\ninvalidate it.\n\nThe invalidation is deferred rather than run after the transaction: a\nretried install aborts on ErrPluginAlreadyInstalled before reaching any\npost-transaction code, so a DEL placed there is unreachable once it has\nfailed once.\n\nTTL defaults to 60 minutes, configurable via\nPLUGIN_MODEL_INSTALLATIONS_CACHE_TTL.\n\n* Update PLUGIN_MODEL_INSTALLATIONS_CACHE_TTL value\n\n* Increase PluginModelInstallationsCacheTTL to 1440\n\n* feat(cache): put the model installations cache behind a switch, off by default\n\nThe daemon cache holds the same tenant payload dify already caches, so leaving\nboth on doubles the redis footprint and forces a scale-up before a cloud\nproduction rollout. PLUGIN_MODEL_INSTALLATIONS_CACHE_ENABLED defaults to false;\nenable it only where dify runs with PLUGIN_MODEL_PROVIDERS_CACHE_ENABLED=false.",
          "timestamp": "2026-07-28T02:01:23-07:00",
          "tree_id": "46f1d3d1f62729d4f60c06e21c97d3cb76a5181d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0b66639aba65c62f6e6d4a5dba2cfea1400d67d7"
        },
        "date": 1785229398688,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.82,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.82,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "52963600+GareArc@users.noreply.github.com",
            "name": "Xiyuan Chen",
            "username": "GareArc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2645d521f03b47e08666477f5406d97a8f27518",
          "message": "fix: prevent plugin declaration cache eviction loop from spinning forever (#784)\n\nmemCache tracked its size in a hand-maintained itemSize counter alongside\nc.items. DeletePluginDeclarationCache removed entries from the map without\ndecrementing the counter, so itemSize drifted permanently above\nlen(c.items). Once the drift reached maxMemCacheSize the eviction loop in\nset could no longer escape: it emptied the map, leastKey stayed \"\", nothing\nwas deleted, and itemSize never dropped below the threshold. The loop then\nspun under c.Lock(), pinning a core and blocking every reader of the\ndeclaration cache until the process was restarted.\n\nDrive eviction off len(c.items) instead of a parallel counter, which removes\nthe drift entirely, and break out of the loop when there is nothing left to\nevict so no future accounting error can reintroduce a non-terminating loop.\n\nAlso collapse get to a single write lock. It read item.lastAccess after\nreleasing RLock while other goroutines mutated that field under Lock, which\nthe race detector flags. The read lock bought nothing, since every cache hit\nalready took the write lock to update accessCount.\n\nCloses #783",
          "timestamp": "2026-07-29T08:57:33+08:00",
          "tree_id": "b640545266d832b6a69b4d02a2f1a4705b6edc28",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a2645d521f03b47e08666477f5406d97a8f27518"
        },
        "date": 1785286770039,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.43,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.43,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dde811442fdd95e559bcf77ac6ec9ba02905d04e",
          "message": "fix: upgrade deps to resolve CVEs (grpc, otel, quic-go) (#786)\n\n- google.golang.org/grpc v1.80.0 → v1.82.1 (GHSA-hrxh-6v49-42gf, CVSS 8.8)\n- go.opentelemetry.io/otel v1.43.0 → v1.44.0 (CVE-2026-41178)\n- github.com/quic-go/quic-go v0.59.0 → v0.59.1 (CVE-2026-40898, CVSS 5.3)",
          "timestamp": "2026-07-29T09:43:40+08:00",
          "tree_id": "5cfddfb64fd1c114f18e19eb27918ffbbd112379",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/dde811442fdd95e559bcf77ac6ec9ba02905d04e"
        },
        "date": 1785289559298,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkStream",
            "value": 19.72,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - ns/op",
            "value": 19.72,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eff6e1eef304cbeb43de2df82ee575bde0a957e6",
          "message": "feat: split oversized serverless requests to avoid lambda payload limit (#778)\n\n* feat: split oversized serverless requests to avoid lambda payload limit\n\n* clean up\n\n* docs: Dosu updates for PR #778\n\n---------\n\nCo-authored-by: dosubot[bot] <131922026+dosubot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-29T17:23:24+08:00",
          "tree_id": "6e95904e5af540d666cb3204e4b2e0b8e2e717ef",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/eff6e1eef304cbeb43de2df82ee575bde0a957e6"
        },
        "date": 1785317170863,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 117797912,
            "unit": "ns/op\t 890.15 MB/s\t212733005 B/op\t    1896 allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 117797912,
            "unit": "ns/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 890.15,
            "unit": "MB/s",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212733005,
            "unit": "B/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.77,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.77,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "399488ad01457b3f92ca4641eb7a26f05ac4e9e6",
          "message": "fix: fix concurrent write map lead panic (#789)",
          "timestamp": "2026-07-31T17:12:24+08:00",
          "tree_id": "237af5452e155a2d60b9f01ea1e796e33e63ffd9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/399488ad01457b3f92ca4641eb7a26f05ac4e9e6"
        },
        "date": 1785489309285,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 117019184,
            "unit": "ns/op\t 896.07 MB/s\t212783749 B/op\t    1896 allocs/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 117019184,
            "unit": "ns/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 896.07,
            "unit": "MB/s",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212783749,
            "unit": "B/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.65,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.65,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "euxx@users.noreply.github.com",
            "name": "eux",
            "username": "euxx"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76ddb6249ed20e583d1204dfebec0fec0a22b94e",
          "message": "fix: isolate backwards invocation contexts (#788)\n\nReturn a context-bound invocation copy for each manager request so canceled plugin sessions cannot affect subsequent calls to Dify internal APIs.",
          "timestamp": "2026-08-04T14:22:08+08:00",
          "tree_id": "a393d479497f87f929f1c1ca93e01aabb6d7d6c8",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/76ddb6249ed20e583d1204dfebec0fec0a22b94e"
        },
        "date": 1785824687310,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 116692543,
            "unit": "ns/op\t 898.58 MB/s\t212640745 B/op\t    1896 allocs/op",
            "extra": "307 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 116692543,
            "unit": "ns/op",
            "extra": "307 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 898.58,
            "unit": "MB/s",
            "extra": "307 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212640745,
            "unit": "B/op",
            "extra": "307 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "307 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.48,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.48,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "163079241+dparkmit24@users.noreply.github.com",
            "name": "David Park",
            "username": "dparkmit24"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bdebc14cbeeb7951dd0923c165836ae2149da08a",
          "message": "feat(model-declaration): support per-field help on model provider credentials (#774)\n\nModel-provider credential form fields (ModelProviderCredentialFormSchema)\ndid not model a per-field help, so a plugin manifest's help on such a\nfield was silently dropped during unmarshal and never reached the\nmanagement-API declaration. Tool credential fields (ProviderConfig)\nalready carry Help and URL, so tool credential help renders while model\nprovider help does not.\n\nAdd Help and URL to ModelProviderCredentialFormSchema, matching the\nProviderConfig fields, to bring model-provider credentials to parity.\nAdditive and optional; no behavior change for existing plugins. Add a\nround-trip test asserting help survives unmarshal and marshal.",
          "timestamp": "2026-08-04T14:28:09+08:00",
          "tree_id": "96577ee5f94c628fbe379977c9fc03eeb767b88f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/bdebc14cbeeb7951dd0923c165836ae2149da08a"
        },
        "date": 1785825051777,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 117111068,
            "unit": "ns/op\t 895.37 MB/s\t213906349 B/op\t    1897 allocs/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 117111068,
            "unit": "ns/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 895.37,
            "unit": "MB/s",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213906349,
            "unit": "B/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.77,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.77,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "497533265@qq.com",
            "name": "zyqzyq",
            "username": "zyqzyq"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f477b50b9d0febea081625b3dc08f430b509e721",
          "message": "add param type date and date-picker (#733)",
          "timestamp": "2026-08-05T13:35:56+08:00",
          "tree_id": "ea1d61d440730b1baf563b305e50c9c95424fe1a",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f477b50b9d0febea081625b3dc08f430b509e721"
        },
        "date": 1785908316035,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 116927286,
            "unit": "ns/op\t 896.78 MB/s\t213694571 B/op\t    1897 allocs/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 116927286,
            "unit": "ns/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 896.78,
            "unit": "MB/s",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213694571,
            "unit": "B/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.33,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.33,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wh2099@pm.me",
            "name": "WH-2099",
            "username": "WH-2099"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "240531b8b53f90be3bb992ab93eca1a7d190f8b8",
          "message": "fix(tts): propagate output mime type (#793)",
          "timestamp": "2026-08-05T17:06:17+08:00",
          "tree_id": "39d31e1b2386407f4bb16ee25f949f39d3295495",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/240531b8b53f90be3bb992ab93eca1a7d190f8b8"
        },
        "date": 1785920929919,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 120428991,
            "unit": "ns/op\t 870.70 MB/s\t212392045 B/op\t    1896 allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 120428991,
            "unit": "ns/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 870.7,
            "unit": "MB/s",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212392045,
            "unit": "B/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7334f6513ac5d6449d388e7a3e39676856788fa1",
          "message": "chore: add more detail log and record real error in install task (#792)",
          "timestamp": "2026-08-06T16:48:37+08:00",
          "tree_id": "f1d642e3f2d77671f35c317129b33561c588b523",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7334f6513ac5d6449d388e7a3e39676856788fa1"
        },
        "date": 1786006270051,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 118831181,
            "unit": "ns/op\t 882.41 MB/s\t213232545 B/op\t    1897 allocs/op",
            "extra": "300 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 118831181,
            "unit": "ns/op",
            "extra": "300 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 882.41,
            "unit": "MB/s",
            "extra": "300 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213232545,
            "unit": "B/op",
            "extra": "300 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "300 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.62,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.62,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "linw1995@icloud.com",
            "name": "林玮 (Jade Lin)",
            "username": "linw1995"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08e9f62c22d7bcb81d04a84b4346a2fc4d25e2ab",
          "message": "fix: prevent concurrent plugin install conflicts (#794)\n\n* fix: prevent concurrent plugin install conflicts\n\n* fix: skip locking installed tenants",
          "timestamp": "2026-08-06T16:48:56+08:00",
          "tree_id": "414e7c61da176351938176088fef2b934dffa9e9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/08e9f62c22d7bcb81d04a84b4346a2fc4d25e2ab"
        },
        "date": 1786006293139,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 119645750,
            "unit": "ns/op\t 876.40 MB/s\t214050517 B/op\t    1898 allocs/op",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 119645750,
            "unit": "ns/op",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 876.4,
            "unit": "MB/s",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214050517,
            "unit": "B/op",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b938ce98d06819bbb76ffbb45adab3f107cffc3",
          "message": "chore: plugin list improve (#790)\n\n* feat: plugin list query improve\n\n* feat: add category-scoped installed plugin ids\n\n* feat: plugin model summary\n\n* feat: expose verification in model plugin bindings\n\n* test: update Redis client initialization",
          "timestamp": "2026-08-07T10:13:04+08:00",
          "tree_id": "c5d98faaaa736407839ee8752cf799a0a359959e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0b938ce98d06819bbb76ffbb45adab3f107cffc3"
        },
        "date": 1786068948619,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 119618853,
            "unit": "ns/op\t 876.60 MB/s\t213512455 B/op\t    1897 allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 119618853,
            "unit": "ns/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 876.6,
            "unit": "MB/s",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213512455,
            "unit": "B/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.88,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.88,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hjlarry@163.com",
            "name": "非法操作",
            "username": "hjlarry"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1310a18b2f6bc6f18768a0a6265484830891433c",
          "message": "refactor(tool)!: rename date-picker type to date-range (#795)",
          "timestamp": "2026-08-07T13:50:45+08:00",
          "tree_id": "7605feec12fc0c896446373c11f813d197933c00",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1310a18b2f6bc6f18768a0a6265484830891433c"
        },
        "date": 1786082010425,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 118726350,
            "unit": "ns/op\t 883.19 MB/s\t213273729 B/op\t    1897 allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 118726350,
            "unit": "ns/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 883.19,
            "unit": "MB/s",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213273729,
            "unit": "B/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.59,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.59,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sash@ela.city",
            "name": "Sash",
            "username": "SashaMIT"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6fde0a7fbdf8a50e655db369fb4e84b1f194918c",
          "message": "fix(packager): reject zip entries that escape the extraction directory (#796)\n\n* fix(packager): reject zip entries that escape the extraction directory\n\nZipPluginDecoder.ExtractTo joined each entry's dir/filename onto the\ndestination with path.Join, which cleans but does not contain: an entry\nnamed '../../x' resolves outside dst, giving an uploaded .difypkg\narbitrary file write (overwriting runtime files or planted code that\nthe daemon then executes) wherever signature verification is off or the\npackage source is otherwise trusted enough to extract.\n\nEach entry is now resolved against dst with filepath.Rel and rejected\nunless the result is strictly contained. Adds regression tests for the\ntraversal case and for normal nested entries.\n\nSigned-off-by: Sasha Mitchell <sash.t.mitchell@gmail.com>\n\n* fix(packager): extract through os.OpenRoot per review\n\nAdopt the review suggestion: writes now go through a root-scoped handle,\nso extraction cannot escape dst even if a path slips past the lexical\nRel() guard (symlink or platform edge). The explicit check stays for the\ndomain error message; OpenRoot is the enforcement layer.\n\n---------\n\nSigned-off-by: Sasha Mitchell <sash.t.mitchell@gmail.com>",
          "timestamp": "2026-08-07T15:33:24+08:00",
          "tree_id": "f0e878a702e13cb58b0b3144b0627434656acd4f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6fde0a7fbdf8a50e655db369fb4e84b1f194918c"
        },
        "date": 1786088187001,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 118595367,
            "unit": "ns/op\t 884.16 MB/s\t212480227 B/op\t    1896 allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 118595367,
            "unit": "ns/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 884.16,
            "unit": "MB/s",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212480227,
            "unit": "B/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.56,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.56,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7689337784593a1e87b0dc391402f4779a278ba7",
          "message": "chore(deps): bump go-git/go-git to v5.19.2 to fix CVE-2026-71556/71557 (#802)\n\nFixes CVE-2026-71556 (improper link resolution / link following) and\nCVE-2026-71557 (path traversal), both affecting github.com/go-git/go-git/v5\n<= 5.19.1 and resolved in 5.19.2.\n\nGenerated with [Devin](https://devin.ai)\n\nCo-authored-by: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-11T16:30:42+08:00",
          "tree_id": "ac2e80d7c17f4619a67b78ec5136222426a958a4",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7689337784593a1e87b0dc391402f4779a278ba7"
        },
        "date": 1786437270559,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 117341577,
            "unit": "ns/op\t 893.61 MB/s\t213185441 B/op\t    1897 allocs/op",
            "extra": "306 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 117341577,
            "unit": "ns/op",
            "extra": "306 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 893.61,
            "unit": "MB/s",
            "extra": "306 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213185441,
            "unit": "B/op",
            "extra": "306 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "306 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.83,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.83,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "52963600+GareArc@users.noreply.github.com",
            "name": "Xiyuan Chen",
            "username": "GareArc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "513bda1bb02648e96efe5a1f142020d9c0894965",
          "message": "chore(deps): bump github.com/klauspost/compress from 1.18.0 to 1.18.7 (#803)\n\nClears GHSA-259r-337f-4rfw (out-of-bounds read in the S2 dictionary encoder\nwhen given a crafted dictionary). Indirect dependency, reached only through\nprometheus/client_golang's use of compress/zstd — the affected s2 package is\nnot imported, so the vulnerable path is not reachable in this binary.\n\nPatch-level bump, no ride-alongs.",
          "timestamp": "2026-08-13T13:45:04+08:00",
          "tree_id": "5c7c6d5efa2f423d2b06d88a9f6536c2e3b43e82",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/513bda1bb02648e96efe5a1f142020d9c0894965"
        },
        "date": 1786600054563,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 120041598,
            "unit": "ns/op\t 873.51 MB/s\t212986395 B/op\t    1897 allocs/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 120041598,
            "unit": "ns/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 873.51,
            "unit": "MB/s",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212986395,
            "unit": "B/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.92,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.92,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wh2099@pm.me",
            "name": "WH-2099",
            "username": "WH-2099"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1508955a48912488a3d1ef1d79b36a2fcc2bd2bd",
          "message": "fix(persistence): validate delete and exist keys (#805)",
          "timestamp": "2026-08-14T19:50:58+08:00",
          "tree_id": "c7698b31f84ba0c83eae1233c4f15ca323ea4460",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1508955a48912488a3d1ef1d79b36a2fcc2bd2bd"
        },
        "date": 1786708433224,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 207613873,
            "unit": "ns/op\t 505.06 MB/s\t211016573 B/op\t    1895 allocs/op",
            "extra": "170 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 207613873,
            "unit": "ns/op",
            "extra": "170 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 505.06,
            "unit": "MB/s",
            "extra": "170 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 211016573,
            "unit": "B/op",
            "extra": "170 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1895,
            "unit": "allocs/op",
            "extra": "170 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 24.9,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 24.9,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1d37034a251f11f6ba8cc298a4354ae5b218724",
          "message": "feat: support tool_choice param (#807)",
          "timestamp": "2026-08-20T08:59:20+08:00",
          "tree_id": "a0b4feea4b4f4e267a839012e51ad95ebdaca5cb",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b1d37034a251f11f6ba8cc298a4354ae5b218724"
        },
        "date": 1787187746239,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 119174922,
            "unit": "ns/op\t 879.86 MB/s\t213688416 B/op\t    1897 allocs/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 119174922,
            "unit": "ns/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 879.86,
            "unit": "MB/s",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213688416,
            "unit": "B/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.32,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.32,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "linw1995@icloud.com",
            "name": "林玮 (Jade Lin)",
            "username": "linw1995"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bdb5642a19009c944b78eca12f3d176801a4a8be",
          "message": "fix: make shared plugin runtime installs idempotent (#804)\n\n* fix: create plugin tasks per tenant\n\n* fix: add owner-safe runtime locks\n\n* fix: make local runtime installs idempotent\n\n* fix: converge serverless runtime installs\n\n* fix: preserve timed-out local runtimes\n\n* fix: treat runtime locks as advisory\n\n* docs: Dosu updates for PR #804\n\n---------\n\nCo-authored-by: dosubot[bot] <131922026+dosubot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-21T16:36:58+08:00",
          "tree_id": "c0e8f34f858ed9977f9f888b22033f39326673d7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/bdb5642a19009c944b78eca12f3d176801a4a8be"
        },
        "date": 1787301577249,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 119494599,
            "unit": "ns/op\t 877.51 MB/s\t213036206 B/op\t    1896 allocs/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 119494599,
            "unit": "ns/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 877.51,
            "unit": "MB/s",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213036206,
            "unit": "B/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.8,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.8,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zyqzyq08@qq.com",
            "name": "zyqzyq",
            "username": "zyqzyq"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d37dca3bfa8f0cc661f9850b4b47dbccfc4bb50b",
          "message": "feat: support reset_on_change parameter schema (#801)",
          "timestamp": "2026-08-24T17:05:52+08:00",
          "tree_id": "c983c21dba1c84ccfa3b5859ccdd2ab24dd18127",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/d37dca3bfa8f0cc661f9850b4b47dbccfc4bb50b"
        },
        "date": 1787562519680,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 126317352,
            "unit": "ns/op\t 830.11 MB/s\t212754952 B/op\t    1896 allocs/op",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 126317352,
            "unit": "ns/op",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 830.11,
            "unit": "MB/s",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212754952,
            "unit": "B/op",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.98,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.98,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sash.t.mitchell@gmail.com",
            "name": "Sash",
            "username": "SashaMIT"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a00091320c08878fa20cd5805ead5314f63bbef0",
          "message": "fix(local-runtime): stop inheriting daemon environment in plugin subprocesses (#799)\n\ngetInstanceCmd built plugin processes with cmd.Environ(), copying the\ndaemon's full environment (DB_PASSWORD, SERVER_KEY, DIFY_INNER_API_KEY,\nRedis and cloud storage credentials) into every plugin subprocess, where\nany installed plugin could read and exfiltrate it over the network.\n\nReplace inheritance with an explicit allowlist builder,\nBuildPluginCommandEnv, mirroring the existing buildUVCommandEnv pattern\nused for the uv installer child process. The allowlist passes through\nwhat plugins legitimately need (PATH, HOME, locale variables, temp\ndirectories, TZ, CA bundle and proxy variables), daemon config proxy\nsettings take precedence over inherited ones, and INSTALL_METHOD=local\nis set as before. The slim CLI local mode used the same os.Environ()\npattern for marketplace-downloaded plugins and now shares the builder.",
          "timestamp": "2026-08-24T17:07:33+08:00",
          "tree_id": "0e91fc65bdd92e00d06765e270b9eccdebbfba1f",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a00091320c08878fa20cd5805ead5314f63bbef0"
        },
        "date": 1787562611808,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 119647978,
            "unit": "ns/op\t 876.38 MB/s\t213703151 B/op\t    1897 allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 119647978,
            "unit": "ns/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 876.38,
            "unit": "MB/s",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213703151,
            "unit": "B/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.47,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.47,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sash.t.mitchell@gmail.com",
            "name": "Sash",
            "username": "SashaMIT"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5571d5722f3d776213d481c2dd5fa143d30ebaf1",
          "message": "fix(remote-debug): gate registration messages on completed handshake (#800)\n\nThe remote-debugging TCP server authenticates clients with a handshake\nmessage carrying a per-tenant key, but onMessage never enforced it:\nASSET_CHUNK, the declaration messages and END were all processed while\nruntime.handshake was still false. The only enforcement was a 10 second\ntimer closing connections that never handshake, and a full registration\ncompletes well inside that window, so an unauthenticated client could\nwrite assets to media storage, consume connection slots and register\narbitrary plugin identities in the node registry.\n\nReject every registration message other than HAND_SHAKE until the\nhandshake completes, close the connection with a handshake failure and\nlatch handshakeFailed so later messages are ignored. The 10 second\ntimer stays as-is.",
          "timestamp": "2026-08-24T17:12:30+08:00",
          "tree_id": "83141d649a58aa05eae3239d1ea97fd604208cf2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5571d5722f3d776213d481c2dd5fa143d30ebaf1"
        },
        "date": 1787562907332,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 117300859,
            "unit": "ns/op\t 893.92 MB/s\t213346935 B/op\t    1897 allocs/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 117300859,
            "unit": "ns/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 893.92,
            "unit": "MB/s",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213346935,
            "unit": "B/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "304 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.44,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.44,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sash.t.mitchell@gmail.com",
            "name": "Sash",
            "username": "SashaMIT"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5571d5722f3d776213d481c2dd5fa143d30ebaf1",
          "message": "fix(remote-debug): gate registration messages on completed handshake (#800)\n\nThe remote-debugging TCP server authenticates clients with a handshake\nmessage carrying a per-tenant key, but onMessage never enforced it:\nASSET_CHUNK, the declaration messages and END were all processed while\nruntime.handshake was still false. The only enforcement was a 10 second\ntimer closing connections that never handshake, and a full registration\ncompletes well inside that window, so an unauthenticated client could\nwrite assets to media storage, consume connection slots and register\narbitrary plugin identities in the node registry.\n\nReject every registration message other than HAND_SHAKE until the\nhandshake completes, close the connection with a handshake failure and\nlatch handshakeFailed so later messages are ignored. The 10 second\ntimer stays as-is.",
          "timestamp": "2026-08-24T17:12:30+08:00",
          "tree_id": "83141d649a58aa05eae3239d1ea97fd604208cf2",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5571d5722f3d776213d481c2dd5fa143d30ebaf1"
        },
        "date": 1787562911510,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 117850058,
            "unit": "ns/op\t 889.75 MB/s\t213091140 B/op\t    1896 allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 117850058,
            "unit": "ns/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 889.75,
            "unit": "MB/s",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213091140,
            "unit": "B/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "301 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.18,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.18,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "camough@gmail.com",
            "name": "Cam O.",
            "username": "camerono"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ca102fb0a643fc1f3d39e9b9752933b70643057",
          "message": "build(deps): bump golang.org/x/crypto to v0.55.0 (CVE-2026-56854) (#810)",
          "timestamp": "2026-09-03T14:20:14+08:00",
          "tree_id": "05a541c29262845b3a71af7c239c0b0669148d22",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1ca102fb0a643fc1f3d39e9b9752933b70643057"
        },
        "date": 1788416585123,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 124929341,
            "unit": "ns/op\t 839.34 MB/s\t212921041 B/op\t    1896 allocs/op",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 124929341,
            "unit": "ns/op",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 839.34,
            "unit": "MB/s",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212921041,
            "unit": "B/op",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "280 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.66,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.66,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe0c3d923b43985ae6a666db0f97a9f4f46548b5",
          "message": "build(deps): bump golang.org/x/crypto to v0.56.0 and google.golang.org/grpc to v1.83.2 (#813)\n\nImage scans of the plugin daemon flag high-severity vulnerabilities in two\ntransitive dependencies:\n\n- golang.org/x/crypto: CVE-2026-78662, CVE-2026-56855 (fixed in v0.56.0)\n- google.golang.org/grpc: CVE-2026-84304, CVE-2026-84303 (fixed in v1.83.1),\n  CVE-2026-84445 (fixed in v1.82.2)\n\nx/crypto v0.57.0 was skipped because it was published less than a week ago.\nThe grpc minor bump pulls forward the google.golang.org/api and\ncloud.google.com/go module set plus the matching otel contrib\ninstrumentation, as required by minimal version selection.\n\nGenerated with [Devin](https://devin.ai)\n\nCo-authored-by: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-09T15:44:06+08:00",
          "tree_id": "5fc1fe281b789778209edbcb9c1424e4b9aa1fff",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/fe0c3d923b43985ae6a666db0f97a9f4f46548b5"
        },
        "date": 1788940010254,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 126386604,
            "unit": "ns/op\t 829.66 MB/s\t212724003 B/op\t    1896 allocs/op",
            "extra": "279 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 126386604,
            "unit": "ns/op",
            "extra": "279 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 829.66,
            "unit": "MB/s",
            "extra": "279 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212724003,
            "unit": "B/op",
            "extra": "279 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "279 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.64,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.64,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "916125788@qq.com",
            "name": "zyssyz123",
            "username": "zyssyz123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94e0e747b282cca811ad29d370a5b42d14953858",
          "message": "fix: separate backwards LLM stream timeout budgets (#815)\n\n* fix(backwards-invocation): separate LLM stream timeout budgets\n\n* test(backwards-invocation): tolerate cutoff within any response frame",
          "timestamp": "2026-09-11T14:36:50+08:00",
          "tree_id": "519fad445e35cc7f1d995d0eed15d3985d2b5090",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/94e0e747b282cca811ad29d370a5b42d14953858"
        },
        "date": 1789108744348,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 124284233,
            "unit": "ns/op\t 843.69 MB/s\t213449148 B/op\t    1897 allocs/op",
            "extra": "276 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 124284233,
            "unit": "ns/op",
            "extra": "276 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 843.69,
            "unit": "MB/s",
            "extra": "276 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213449148,
            "unit": "B/op",
            "extra": "276 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "276 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.35,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.35,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "144546710+Souravrajvi0@users.noreply.github.com",
            "name": "Sourav Rajvi",
            "username": "Souravrajvi0"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9dba2fd124ff7b07561b0635b1f0858d0026930c",
          "message": "fix: use container-local UV cache dir for plugin dependencies (Fixes langgenius/dify#42433) (#819)\n\n* fix: use container-local UV cache dir for plugin dependencies\n\nDefault UV_CACHE_DIR to /tmp/.uv-cache instead of PLUGIN_WORKING_PATH/.uv-cache\nso uv does not write to Docker bind mounts where WSL and mixed UIDs cause\npermission denied errors during local plugin installs.\n\nFixes langgenius/dify#42433\n\n* fix: keep PLUGIN_WORKING_PATH/.uv-cache as default UV cache\n\nHonor UV_CACHE_DIR only when explicitly set so persisted volume caches\nkeep working across container recreation. Document optional override for\nDocker/WSL bind-mount permission issues.",
          "timestamp": "2026-09-18T17:09:36+08:00",
          "tree_id": "e07d60f21b70eaa69ddbb5f891734ff85172f850",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9dba2fd124ff7b07561b0635b1f0858d0026930c"
        },
        "date": 1789722716509,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 120632368,
            "unit": "ns/op\t 869.23 MB/s\t214295857 B/op\t    1898 allocs/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 120632368,
            "unit": "ns/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 869.23,
            "unit": "MB/s",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214295857,
            "unit": "B/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "297 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.56,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.56,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "144546710+Souravrajvi0@users.noreply.github.com",
            "name": "Sourav Rajvi",
            "username": "Souravrajvi0"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3b18b6beb26670deb8e965fc09f3f010455eb7c9",
          "message": "feat(metrics): add plugin_daemon invoke and process Prometheus metrics (#821)\n\nExpose issue #812 metrics on the existing /metrics endpoint: in-flight\ninvokes, invoke duration by outcome, invoke errors by class, and per-plugin\nprocess counts from runtime scale events. Wire invoke metrics through the SSE\ninvoke path and register GET /metrics alongside /metrics/.",
          "timestamp": "2026-09-21T13:48:09+08:00",
          "tree_id": "e630d9c5cb0dba23dd17e62a672475afc84fa2b4",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3b18b6beb26670deb8e965fc09f3f010455eb7c9"
        },
        "date": 1789969880001,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 129284932,
            "unit": "ns/op\t 811.06 MB/s\t213240062 B/op\t    1897 allocs/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 129284932,
            "unit": "ns/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 811.06,
            "unit": "MB/s",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213240062,
            "unit": "B/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.13,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.13,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "144546710+Souravrajvi0@users.noreply.github.com",
            "name": "Sourav Rajvi",
            "username": "Souravrajvi0"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0d9298781d90c9f090442a33d2f4e48af606cb9",
          "message": "fix(endpoint): keep session alive after webhook client disconnect (#820)\n\n* fix(endpoint): keep session alive after webhook client disconnect\n\nEndpoint plugins use backwards invocations that can outlive short HTTP\ncallback timeouts. Decouple the session context from request cancellation\nand wait for the handler to finish after the client disconnects so\nsessionToInstanceMap is not torn down early (fixes #808).\n\n* fix(endpoint): bound detached session context to max execution time\n\nApply review feedback: wrap WithoutCancel with WithTimeout so endpoint\nplugin sessions still expire at maxExecutionTime while ignoring HTTP\ndisconnect cancellation (fixes #808).",
          "timestamp": "2026-09-21T16:42:01+08:00",
          "tree_id": "f746971142d4f3916a87166eec6c3956c9b9921e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c0d9298781d90c9f090442a33d2f4e48af606cb9"
        },
        "date": 1789980243146,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 122029768,
            "unit": "ns/op\t 859.28 MB/s\t213052275 B/op\t    1897 allocs/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 122029768,
            "unit": "ns/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 859.28,
            "unit": "MB/s",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213052275,
            "unit": "B/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.62,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.62,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "zhangxin@dify.ai",
            "name": "Xin Zhang",
            "username": "zhangx1n"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90b585ee8a0ffea017be3788f772728ea1e8c04c",
          "message": "fix: ensure plugin declaration exists when install commits (#823)\n\nUninstalling or upgrading away the last reference of a plugin deletes its\nplugin_declarations row. An install job reads the declaration when it is\nrequested and commits only after the runtime is ready, so a last uninstall\nin between left an installation whose declaration could no longer be found.\n\nInstallPlugin and UpgradePlugin now insert the declaration row with\nON CONFLICT DO NOTHING inside their transaction, after the plugin row is\nlocked, which serializes it with the delete in UninstallPlugin/UpgradePlugin.",
          "timestamp": "2026-09-21T17:32:43+08:00",
          "tree_id": "9f1609cf0223ce24f93df790a674aa9725d1a829",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/90b585ee8a0ffea017be3788f772728ea1e8c04c"
        },
        "date": 1789983309617,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 123536584,
            "unit": "ns/op\t 848.80 MB/s\t213413358 B/op\t    1897 allocs/op",
            "extra": "288 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 123536584,
            "unit": "ns/op",
            "extra": "288 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 848.8,
            "unit": "MB/s",
            "extra": "288 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213413358,
            "unit": "B/op",
            "extra": "288 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "288 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.81,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.81,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "31929997+FFXN@users.noreply.github.com",
            "name": "FFXN",
            "username": "FFXN"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "712d6d542997857b680c51b6ed76395b0ddd2417",
          "message": "feat: add remote metadata and checksum support for OnlineDriveFile (#818)\n\n* feat: add remote metadata and checksum support for OnlineDriveFile\n\n* test(datasource): exercise daemon JSON parser\n\nVerify online-drive remote metadata survives the same parser used by plugin invocations, including provider-specific checksum algorithms and download metadata.",
          "timestamp": "2026-09-21T23:29:26+08:00",
          "tree_id": "6d8d8fdcdae83afee642289ba00f485cbbef04e5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/712d6d542997857b680c51b6ed76395b0ddd2417"
        },
        "date": 1790004700796,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 124193979,
            "unit": "ns/op\t 844.31 MB/s\t213911833 B/op\t    1897 allocs/op",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 124193979,
            "unit": "ns/op",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 844.31,
            "unit": "MB/s",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213911833,
            "unit": "B/op",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.64,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.64,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19f4ab576dfd1a26365a72f97dfc2b3351be1754",
          "message": "feat(serverless): add activation preflight before plugin invocation (#811)\n\n* feat: add serverless activation semantic\n\n* Add error handling for response body read\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2026-09-22T10:07:46+08:00",
          "tree_id": "be1d3f8fc12332de8e8f05b369bc712dc313db2d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/19f4ab576dfd1a26365a72f97dfc2b3351be1754"
        },
        "date": 1790043001300,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 124351078,
            "unit": "ns/op\t 843.24 MB/s\t212718853 B/op\t    1896 allocs/op",
            "extra": "282 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 124351078,
            "unit": "ns/op",
            "extra": "282 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 843.24,
            "unit": "MB/s",
            "extra": "282 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212718853,
            "unit": "B/op",
            "extra": "282 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "282 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "131922026+dosubot[bot]@users.noreply.github.com",
            "name": "dosubot[bot]",
            "username": "dosubot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5f63c84ba245b66518d6fcdc3d20ede1ed0075e",
          "message": "docs: document opt-in HttpStreamTimeouts for streaming requests (#816)\n\nCo-authored-by: dosubot[bot] <131922026+dosubot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-22T10:12:28+08:00",
          "tree_id": "3c7352b4c75d4141dfc42febb9b7987b73167364",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b5f63c84ba245b66518d6fcdc3d20ede1ed0075e"
        },
        "date": 1790043270601,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 129978079,
            "unit": "ns/op\t 806.73 MB/s\t212920307 B/op\t    1897 allocs/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 129978079,
            "unit": "ns/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 806.73,
            "unit": "MB/s",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212920307,
            "unit": "B/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.04,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.04,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "hackty@163.com",
            "name": "Yang.Tao",
            "username": "hackty"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c798168e4c77890f8f605238718dd64a4cfb9939",
          "message": "fix: Fixed escaping in generated configuration files (#817)\n\n* fix: Fixed escaping in generated configuration files\n\n* fix: add unit test for renderTemplate no HTML escaping",
          "timestamp": "2026-09-23T13:52:23+08:00",
          "tree_id": "2994612988a5f7ec5947584c60540a42495df4a9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c798168e4c77890f8f605238718dd64a4cfb9939"
        },
        "date": 1790142857886,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 122234317,
            "unit": "ns/op\t 857.84 MB/s\t213141168 B/op\t    1897 allocs/op",
            "extra": "289 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 122234317,
            "unit": "ns/op",
            "extra": "289 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 857.84,
            "unit": "MB/s",
            "extra": "289 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213141168,
            "unit": "B/op",
            "extra": "289 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "289 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.89,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.89,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "144546710+Souravrajvi0@users.noreply.github.com",
            "name": "Sourav Rajvi",
            "username": "Souravrajvi0"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "689f331ff94eb1af56bf403ddc7ba42528d5d001",
          "message": "fix: ensure serverless runtime before plugin upgrade commits (#831)\n\nWhen a new plugin package was already registered, UpgradePlugin skipped\nEnsureRuntime and applied the DB upgrade synchronously. A failed Lambda/ECR\nlaunch could still remove the previous installation, matching reports like\nlanggenius/dify#43319.\n\nAlways run the async upgrade job so runtime launch must succeed before\ntenant installation records are mutated.",
          "timestamp": "2026-10-08T10:43:45+08:00",
          "tree_id": "7cd4c68284f2d06d3bab6b906c8680f62573835b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/689f331ff94eb1af56bf403ddc7ba42528d5d001"
        },
        "date": 1791427633212,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 118721860,
            "unit": "ns/op\t 883.22 MB/s\t213682009 B/op\t    1897 allocs/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 118721860,
            "unit": "ns/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 883.22,
            "unit": "MB/s",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213682009,
            "unit": "B/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.56,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.56,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "635d262e8e93e34ffb948573327d8486b97a11a3",
          "message": "feat: use dify user to run go and python (#833)",
          "timestamp": "2026-10-10T17:37:53+08:00",
          "tree_id": "7896ad8f2631573e4c60f614ec2e4b349af6f2b8",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/635d262e8e93e34ffb948573327d8486b97a11a3"
        },
        "date": 1791625194996,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 120143973,
            "unit": "ns/op\t 872.77 MB/s\t213495374 B/op\t    1897 allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 120143973,
            "unit": "ns/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 872.77,
            "unit": "MB/s",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213495374,
            "unit": "B/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.66,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.66,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "52963600+GareArc@users.noreply.github.com",
            "name": "Xiyuan Chen",
            "username": "GareArc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f614b20d9e8b8cd0824697d5c588bff1c460fe9",
          "message": "chore(deps): bump x/net to v0.60.0 and otel to v1.45.0 for CVEs (#836)\n\ngolang.org/x/net v0.58.0 -> v0.60.0: CVE-2026-78663 (critical), CVE-2026-78659, CVE-2026-78660, CVE-2026-78669 (high), CVE-2026-97032.\notel modules v1.44.0 -> v1.45.0: CVE-2026-81870.",
          "timestamp": "2026-10-15T14:57:36+08:00",
          "tree_id": "7387f36078356cd008364d090bdc9ad655d92045",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/9f614b20d9e8b8cd0824697d5c588bff1c460fe9"
        },
        "date": 1792047680442,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 123844303,
            "unit": "ns/op\t 846.69 MB/s\t212891976 B/op\t    1897 allocs/op",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 123844303,
            "unit": "ns/op",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 846.69,
            "unit": "MB/s",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212891976,
            "unit": "B/op",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "286 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.84,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.84,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wh2099@pm.me",
            "name": "WH-2099",
            "username": "WH-2099"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5b76b65c4ebb1ef65cecfbd5652f8ffbc02c96a",
          "message": "fix(http)!: redact errors and abort failed endpoint streams (#835)\n\nKeep internal diagnostics in logs and use a fixed public error message.\nAbort incomplete Endpoint responses and propagate failures across nodes.\nKeep HTTP writes in the handler while preserving webhook session lifetime,\nexecution deadlines, and buffered plugin errors.\n\nBREAKING CHANGE: InternalServerError responses use a fixed message, and\nfailed Endpoint streams are interrupted instead of completing with error\ntext appended to the body.\n\nCloses #834\nRefs langgenius/dify-plugin-sdks#398",
          "timestamp": "2026-10-16T16:04:43+08:00",
          "tree_id": "4c73d55be8955cb637b408570fbfe9e486f795bd",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/a5b76b65c4ebb1ef65cecfbd5652f8ffbc02c96a"
        },
        "date": 1792138021147,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 118242799,
            "unit": "ns/op\t 886.80 MB/s\t213638791 B/op\t    1897 allocs/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 118242799,
            "unit": "ns/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 886.8,
            "unit": "MB/s",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213638791,
            "unit": "B/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.63,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.63,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "linw1995@icloud.com",
            "name": "林玮 (Jade Lin)",
            "username": "linw1995"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc105269f5ab31d4bab2f57eb89b25b730d30162",
          "message": "feat: support detailed credential checks and OAuth revocation (#838)",
          "timestamp": "2026-10-20T15:13:21+08:00",
          "tree_id": "fc0222b98ca21c4d0ec3ef7d885a5f79c89cddb6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/fc105269f5ab31d4bab2f57eb89b25b730d30162"
        },
        "date": 1792480512698,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 122612580,
            "unit": "ns/op\t 855.19 MB/s\t213262182 B/op\t    1897 allocs/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 122612580,
            "unit": "ns/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 855.19,
            "unit": "MB/s",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213262182,
            "unit": "B/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.3,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.3,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "linw1995@icloud.com",
            "name": "林玮 (Jade Lin)",
            "username": "linw1995"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1369a6c8e507f16cff5ee0e224dee168e51af32f",
          "message": "fix: honor exact plugin identifiers during dispatch (#839)\n\n* fix: validate dispatches against exact plugin installations\n\n* fix: authorize pinned dispatches by installed plugin ID",
          "timestamp": "2026-10-21T10:58:49+08:00",
          "tree_id": "2b0f8e1640953fb3965162d6b0cf6decd1fc5c57",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1369a6c8e507f16cff5ee0e224dee168e51af32f"
        },
        "date": 1792551638605,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 118877415,
            "unit": "ns/op\t 882.06 MB/s\t214429556 B/op\t    1898 allocs/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 118877415,
            "unit": "ns/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 882.06,
            "unit": "MB/s",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214429556,
            "unit": "B/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.76,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.76,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "linw1995@icloud.com",
            "name": "林玮 (Jade Lin)",
            "username": "linw1995"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c94dd223a24363e2618364e2ef0ecaf5b7196382",
          "message": "fix: reuse installation cache for pinned dispatches (#840)\n\n(cherry picked from commit 0e08f002ffe554f95e743e993745593a54a53121)",
          "timestamp": "2026-10-21T15:11:27+08:00",
          "tree_id": "e0591d6213d4a04d925425cc851fb930ccae28f0",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c94dd223a24363e2618364e2ef0ecaf5b7196382"
        },
        "date": 1792566798370,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 118322284,
            "unit": "ns/op\t 886.20 MB/s\t213236682 B/op\t    1897 allocs/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 118322284,
            "unit": "ns/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 886.2,
            "unit": "MB/s",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213236682,
            "unit": "B/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "303 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.61,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.61,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "52963600+GareArc@users.noreply.github.com",
            "name": "Xiyuan Chen",
            "username": "GareArc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5217dbb54c33fb301e8db64483f81ae2f0da524",
          "message": "chore(deps): require Go toolchain go1.26.10 (CVE-2026-111943) (#841)",
          "timestamp": "2026-10-22T10:03:06+08:00",
          "tree_id": "b63a8c95e903c227809a9b9b13659efc1eef61c5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b5217dbb54c33fb301e8db64483f81ae2f0da524"
        },
        "date": 1792634705052,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 124841247,
            "unit": "ns/op\t 839.93 MB/s\t214004268 B/op\t    1898 allocs/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 124841247,
            "unit": "ns/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 839.93,
            "unit": "MB/s",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214004268,
            "unit": "B/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.99,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.99,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e37945074f4ba603aa088b9a0a80d14b025cdd0d",
          "message": "feat: add instance done event, allow listener subscribe (#843)",
          "timestamp": "2026-10-28T15:50:10+08:00",
          "tree_id": "8d1faec64c2471ec6cc1fd6fe7d0bbcbd141b15c",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/e37945074f4ba603aa088b9a0a80d14b025cdd0d"
        },
        "date": 1793173938754,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 119574736,
            "unit": "ns/op\t 876.92 MB/s\t214106901 B/op\t    1898 allocs/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 119574736,
            "unit": "ns/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 876.92,
            "unit": "MB/s",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214106901,
            "unit": "B/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "298 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 21,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 21,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "40939515+xhdnoah@users.noreply.github.com",
            "name": "xhdnoah",
            "username": "xhdnoah"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "11695cb7656d2af53f8b18f11439e80541c2297b",
          "message": "fix(deps): bump go-jose to v4.1.6 (#844)",
          "timestamp": "2026-10-30T12:11:28+08:00",
          "tree_id": "15b2cd285f01e39bea6cca70071757d317f264e9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/11695cb7656d2af53f8b18f11439e80541c2297b"
        },
        "date": 1793333618868,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 123452941,
            "unit": "ns/op\t 849.37 MB/s\t213421705 B/op\t    1897 allocs/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 123452941,
            "unit": "ns/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 849.37,
            "unit": "MB/s",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213421705,
            "unit": "B/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.96,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.96,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "626682bc5bb82255d78b29e3edad1cc6f0dc9c97",
          "message": "perf: use singleflight merge concurrent request (#845)",
          "timestamp": "2026-10-30T17:02:04+08:00",
          "tree_id": "d67f32e85e00c7f6d6960ab257b20cf391ca0052",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/626682bc5bb82255d78b29e3edad1cc6f0dc9c97"
        },
        "date": 1793351047488,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 120790245,
            "unit": "ns/op\t 868.10 MB/s\t213949521 B/op\t    1898 allocs/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 120790245,
            "unit": "ns/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 868.1,
            "unit": "MB/s",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213949521,
            "unit": "B/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.9,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.9,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wh2099@pm.me",
            "name": "WH-2099",
            "username": "WH-2099"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0d79c6fa65c55bde93ca7d3f669fa3e5b833dcc",
          "message": "fix(invocation): preserve JSON across agent calls and history (#828)\n\n* fix(invocation): preserve JSON in backwards requests\n\n* fix(invocation): preserve numbers in agent requests and responses",
          "timestamp": "2026-11-02T10:32:53+08:00",
          "tree_id": "56caf06a6bf5ee2eaaa78c13d63de488394daf3d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/c0d79c6fa65c55bde93ca7d3f669fa3e5b833dcc"
        },
        "date": 1793586898978,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 120633360,
            "unit": "ns/op\t 869.23 MB/s\t213628845 B/op\t    1897 allocs/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 120633360,
            "unit": "ns/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 869.23,
            "unit": "MB/s",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213628845,
            "unit": "B/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.36,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.36,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7293cd2963afd1433e562f814100de10b751bad",
          "message": "feat(serverless): keep long-running invocations alive via periodic activation (#848)\n\n* feat(serverless): keep long-running invocations alive via periodic activation\n\nLong-running serverless invocations could be scaled to zero by the connector\nmid-flight. After a successful activation preflight, the daemon now re-calls\nthe connector's activate endpoint every\nDIFY_PLUGIN_SERVERLESS_CONNECTOR_ACTIVATION_KEEPALIVE_INTERVAL seconds\n(default 60) until the invocation finishes. Keepalive failures are logged and\nnever abort the invocation.\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>\n\n* fix(serverless): recover panics in activation keepalive goroutine\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>\n\n* fix(config): keep explicit zero keepalive interval so validation rejects it\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-02T16:55:07+08:00",
          "tree_id": "e2266ea16173a37090d8f1d2c284c8028e46a59b",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/b7293cd2963afd1433e562f814100de10b751bad"
        },
        "date": 1793609832265,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 118948453,
            "unit": "ns/op\t 881.54 MB/s\t213867944 B/op\t    1897 allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 118948453,
            "unit": "ns/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 881.54,
            "unit": "MB/s",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213867944,
            "unit": "B/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.85,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.85,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3d88d05184fcd6356303527452232c60fa352192",
          "message": "fix(uploads): clean up multipart temporary files (#850)",
          "timestamp": "2026-11-03T13:27:35+08:00",
          "tree_id": "4051c287c58644a279b8df5bb33c34d3fa9c3927",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3d88d05184fcd6356303527452232c60fa352192"
        },
        "date": 1793683774239,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 126211063,
            "unit": "ns/op\t 830.81 MB/s\t214216474 B/op\t    1898 allocs/op",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 126211063,
            "unit": "ns/op",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 830.81,
            "unit": "MB/s",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214216474,
            "unit": "B/op",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.46,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.46,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "fatelei@gmail.com",
            "name": "wangxiaolei",
            "username": "fatelei"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "14d714820d475075e15bd8dae605d61298382213",
          "message": "perf: decrease marshal json mem usage (#854)",
          "timestamp": "2026-11-05T17:08:17+08:00",
          "tree_id": "193a3602fd51ad05da4ea4dc762d10986d16c283",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/14d714820d475075e15bd8dae605d61298382213"
        },
        "date": 1793870253596,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 128602341,
            "unit": "ns/op\t 815.36 MB/s\t214660035 B/op\t    1898 allocs/op",
            "extra": "266 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 128602341,
            "unit": "ns/op",
            "extra": "266 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 815.36,
            "unit": "MB/s",
            "extra": "266 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214660035,
            "unit": "B/op",
            "extra": "266 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "266 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1527683,
            "unit": "ns/op\t1961.60 MB/s\t 3461849 B/op\t   16035 allocs/op",
            "extra": "24057 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1527683,
            "unit": "ns/op",
            "extra": "24057 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1961.6,
            "unit": "MB/s",
            "extra": "24057 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3461849,
            "unit": "B/op",
            "extra": "24057 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "24057 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 12390,
            "unit": "ns/op\t 840.65 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "2928088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 12390,
            "unit": "ns/op",
            "extra": "2928088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 840.65,
            "unit": "MB/s",
            "extra": "2928088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "2928088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2928088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11807,
            "unit": "ns/op\t 886.10 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3038592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11807,
            "unit": "ns/op",
            "extra": "3038592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 886.1,
            "unit": "MB/s",
            "extra": "3038592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3038592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3038592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 353287,
            "unit": "ns/op\t 942.60 MB/s\t  383631 B/op\t    1634 allocs/op",
            "extra": "105712 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 353287,
            "unit": "ns/op",
            "extra": "105712 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 942.6,
            "unit": "MB/s",
            "extra": "105712 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383631,
            "unit": "B/op",
            "extra": "105712 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "105712 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2832044,
            "unit": "ns/op\t 940.62 MB/s\t 3059183 B/op\t   13059 allocs/op",
            "extra": "12459 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2832044,
            "unit": "ns/op",
            "extra": "12459 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 940.62,
            "unit": "MB/s",
            "extra": "12459 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3059183,
            "unit": "B/op",
            "extra": "12459 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "12459 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 101456,
            "unit": "ns/op\t 923.22 MB/s\t  112855 B/op\t     503 allocs/op",
            "extra": "351789 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 101456,
            "unit": "ns/op",
            "extra": "351789 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 923.22,
            "unit": "MB/s",
            "extra": "351789 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112855,
            "unit": "B/op",
            "extra": "351789 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "351789 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 97227,
            "unit": "ns/op\t 963.85 MB/s\t  112850 B/op\t     503 allocs/op",
            "extra": "377080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 97227,
            "unit": "ns/op",
            "extra": "377080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 963.85,
            "unit": "MB/s",
            "extra": "377080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112850,
            "unit": "B/op",
            "extra": "377080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "377080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2875945,
            "unit": "ns/op\t1042.10 MB/s\t 3474849 B/op\t   16035 allocs/op",
            "extra": "12003 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2875945,
            "unit": "ns/op",
            "extra": "12003 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1042.1,
            "unit": "MB/s",
            "extra": "12003 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3474849,
            "unit": "B/op",
            "extra": "12003 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12003 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 22222934,
            "unit": "ns/op\t1078.88 MB/s\t27676963 B/op\t  128260 allocs/op",
            "extra": "1538 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 22222934,
            "unit": "ns/op",
            "extra": "1538 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1078.88,
            "unit": "MB/s",
            "extra": "1538 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676963,
            "unit": "B/op",
            "extra": "1538 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1538 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.58,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.58,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "40939515+xhdnoah@users.noreply.github.com",
            "name": "xhdnoah",
            "username": "xhdnoah"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5adfbd50af4fe4e978d388df4a96b8166d0797ee",
          "message": "fix(deps): update brotli, x/net and compress for CVEs (#855)",
          "timestamp": "2026-11-10T15:29:55+08:00",
          "tree_id": "1e50bd82da14c8d9b52d8f994cf85bc51bcbadc5",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5adfbd50af4fe4e978d388df4a96b8166d0797ee"
        },
        "date": 1794296313031,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 141979018,
            "unit": "ns/op\t 738.54 MB/s\t213164396 B/op\t    1897 allocs/op",
            "extra": "249 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 141979018,
            "unit": "ns/op",
            "extra": "249 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 738.54,
            "unit": "MB/s",
            "extra": "249 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213164396,
            "unit": "B/op",
            "extra": "249 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "249 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1730076,
            "unit": "ns/op\t1732.12 MB/s\t 3463180 B/op\t   16035 allocs/op",
            "extra": "21192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1730076,
            "unit": "ns/op",
            "extra": "21192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1732.12,
            "unit": "MB/s",
            "extra": "21192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3463180,
            "unit": "B/op",
            "extra": "21192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "21192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 13425,
            "unit": "ns/op\t 775.84 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "2797994 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 13425,
            "unit": "ns/op",
            "extra": "2797994 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 775.84,
            "unit": "MB/s",
            "extra": "2797994 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "2797994 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2797994 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 13609,
            "unit": "ns/op\t 768.76 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "2438428 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 13609,
            "unit": "ns/op",
            "extra": "2438428 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 768.76,
            "unit": "MB/s",
            "extra": "2438428 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "2438428 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2438428 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 345422,
            "unit": "ns/op\t 964.06 MB/s\t  383658 B/op\t    1634 allocs/op",
            "extra": "96393 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 345422,
            "unit": "ns/op",
            "extra": "96393 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 964.06,
            "unit": "MB/s",
            "extra": "96393 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383658,
            "unit": "B/op",
            "extra": "96393 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "96393 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2653442,
            "unit": "ns/op\t1003.94 MB/s\t 3061135 B/op\t   13060 allocs/op",
            "extra": "13490 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2653442,
            "unit": "ns/op",
            "extra": "13490 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1003.94,
            "unit": "MB/s",
            "extra": "13490 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3061135,
            "unit": "B/op",
            "extra": "13490 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13060,
            "unit": "allocs/op",
            "extra": "13490 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 93787,
            "unit": "ns/op\t 998.72 MB/s\t  112830 B/op\t     503 allocs/op",
            "extra": "387864 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 93787,
            "unit": "ns/op",
            "extra": "387864 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 998.72,
            "unit": "MB/s",
            "extra": "387864 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112830,
            "unit": "B/op",
            "extra": "387864 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "387864 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 95699,
            "unit": "ns/op\t 979.24 MB/s\t  112868 B/op\t     503 allocs/op",
            "extra": "380962 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 95699,
            "unit": "ns/op",
            "extra": "380962 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 979.24,
            "unit": "MB/s",
            "extra": "380962 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112868,
            "unit": "B/op",
            "extra": "380962 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "380962 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 3213986,
            "unit": "ns/op\t 932.49 MB/s\t 3471774 B/op\t   16035 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 3213986,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 932.49,
            "unit": "MB/s",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3471774,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 23660554,
            "unit": "ns/op\t1013.33 MB/s\t27676967 B/op\t  128260 allocs/op",
            "extra": "1449 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 23660554,
            "unit": "ns/op",
            "extra": "1449 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1013.33,
            "unit": "MB/s",
            "extra": "1449 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676967,
            "unit": "B/op",
            "extra": "1449 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1449 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 21.71,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 21.71,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "109068730+Cmz9111@users.noreply.github.com",
            "name": "陈民振",
            "username": "Cmz9111"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fa10988ce3fb69af48538d3a6d405fcd4769afc",
          "message": "test(types): add coverage for proxy env var fallback (#18752) (#851)\n\nThe plugin_daemon config only reads uppercase HTTP_PROXY/HTTPS_PROXY/\nNO_PROXY via envconfig, while the sandbox and api containers honour\nlowercase http_proxy/https_proxy/no_proxy. SetDefault already falls\nback to the lowercase variables when the uppercase ones are empty, but\nthis behaviour had no test coverage.\n\nAdd TestProxyEnvVarFallback covering both paths:\n- lowercase vars populate empty proxy fields\n- uppercase values take precedence over lowercase\n\nRefs langgenius/dify#18752",
          "timestamp": "2026-11-11T10:38:15+08:00",
          "tree_id": "9173eebe0b3cf8bc6169c01b7c2db1f427554a00",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/1fa10988ce3fb69af48538d3a6d405fcd4769afc"
        },
        "date": 1794365244025,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 122498787,
            "unit": "ns/op\t 855.99 MB/s\t213361957 B/op\t    1897 allocs/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 122498787,
            "unit": "ns/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 855.99,
            "unit": "MB/s",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213361957,
            "unit": "B/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "283 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1503931,
            "unit": "ns/op\t1992.58 MB/s\t 3462561 B/op\t   16035 allocs/op",
            "extra": "23875 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1503931,
            "unit": "ns/op",
            "extra": "23875 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1992.58,
            "unit": "MB/s",
            "extra": "23875 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3462561,
            "unit": "B/op",
            "extra": "23875 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "23875 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11539,
            "unit": "ns/op\t 902.66 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3226993 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11539,
            "unit": "ns/op",
            "extra": "3226993 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 902.66,
            "unit": "MB/s",
            "extra": "3226993 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3226993 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3226993 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11539,
            "unit": "ns/op\t 906.63 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3121432 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11539,
            "unit": "ns/op",
            "extra": "3121432 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 906.63,
            "unit": "MB/s",
            "extra": "3121432 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3121432 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3121432 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 342943,
            "unit": "ns/op\t 971.03 MB/s\t  383832 B/op\t    1634 allocs/op",
            "extra": "105250 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 342943,
            "unit": "ns/op",
            "extra": "105250 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 971.03,
            "unit": "MB/s",
            "extra": "105250 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383832,
            "unit": "B/op",
            "extra": "105250 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "105250 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2709156,
            "unit": "ns/op\t 983.29 MB/s\t 3061262 B/op\t   13059 allocs/op",
            "extra": "13262 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2709156,
            "unit": "ns/op",
            "extra": "13262 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 983.29,
            "unit": "MB/s",
            "extra": "13262 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3061262,
            "unit": "B/op",
            "extra": "13262 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "13262 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 94203,
            "unit": "ns/op\t 994.30 MB/s\t  112894 B/op\t     503 allocs/op",
            "extra": "409328 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 94203,
            "unit": "ns/op",
            "extra": "409328 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 994.3,
            "unit": "MB/s",
            "extra": "409328 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112894,
            "unit": "B/op",
            "extra": "409328 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "409328 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 95991,
            "unit": "ns/op\t 976.26 MB/s\t  112856 B/op\t     503 allocs/op",
            "extra": "378172 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 95991,
            "unit": "ns/op",
            "extra": "378172 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 976.26,
            "unit": "MB/s",
            "extra": "378172 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112856,
            "unit": "B/op",
            "extra": "378172 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "378172 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2899288,
            "unit": "ns/op\t1033.71 MB/s\t 3463585 B/op\t   16035 allocs/op",
            "extra": "12291 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2899288,
            "unit": "ns/op",
            "extra": "12291 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1033.71,
            "unit": "MB/s",
            "extra": "12291 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3463585,
            "unit": "B/op",
            "extra": "12291 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12291 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 22236711,
            "unit": "ns/op\t1078.21 MB/s\t27676964 B/op\t  128260 allocs/op",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 22236711,
            "unit": "ns/op",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1078.21,
            "unit": "MB/s",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676964,
            "unit": "B/op",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.89,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.89,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sjhpzx@gmail.com",
            "name": "Xin Zhang",
            "username": "zhangx1n"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60e39055e6c233d92cf81b113a880cd96543eda2",
          "message": "fix(serverless): keep reinstall running after caller disconnects (#852)\n\nDetach the reinstall task from the request context so the active\nserverless runtime still switches to the new instance once launch\ncompletes. Fixes ENG-1402.\n\nAmp-Thread-ID: https://ampcode.com/threads/T-01a19fee-954c-7480-a6d1-2f9f525c91a7",
          "timestamp": "2026-11-25T16:07:07+08:00",
          "tree_id": "f9c34f41315bc13c559a8ebcc927db2e6f528a8e",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/60e39055e6c233d92cf81b113a880cd96543eda2"
        },
        "date": 1795594600392,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 125444512,
            "unit": "ns/op\t 835.89 MB/s\t215018457 B/op\t    1898 allocs/op",
            "extra": "272 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 125444512,
            "unit": "ns/op",
            "extra": "272 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 835.89,
            "unit": "MB/s",
            "extra": "272 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 215018457,
            "unit": "B/op",
            "extra": "272 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1898,
            "unit": "allocs/op",
            "extra": "272 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1493925,
            "unit": "ns/op\t2005.92 MB/s\t 3464716 B/op\t   16035 allocs/op",
            "extra": "23610 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1493925,
            "unit": "ns/op",
            "extra": "23610 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 2005.92,
            "unit": "MB/s",
            "extra": "23610 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3464716,
            "unit": "B/op",
            "extra": "23610 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "23610 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11523,
            "unit": "ns/op\t 903.94 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3193062 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11523,
            "unit": "ns/op",
            "extra": "3193062 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 903.94,
            "unit": "MB/s",
            "extra": "3193062 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3193062 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3193062 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11873,
            "unit": "ns/op\t 881.16 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3121579 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11873,
            "unit": "ns/op",
            "extra": "3121579 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 881.16,
            "unit": "MB/s",
            "extra": "3121579 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3121579 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3121579 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 338217,
            "unit": "ns/op\t 984.60 MB/s\t  383601 B/op\t    1634 allocs/op",
            "extra": "106756 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 338217,
            "unit": "ns/op",
            "extra": "106756 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 984.6,
            "unit": "MB/s",
            "extra": "106756 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383601,
            "unit": "B/op",
            "extra": "106756 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "106756 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2636110,
            "unit": "ns/op\t1010.54 MB/s\t 3068575 B/op\t   13059 allocs/op",
            "extra": "13489 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2636110,
            "unit": "ns/op",
            "extra": "13489 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1010.54,
            "unit": "MB/s",
            "extra": "13489 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3068575,
            "unit": "B/op",
            "extra": "13489 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "13489 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 91256,
            "unit": "ns/op\t1026.41 MB/s\t  112852 B/op\t     503 allocs/op",
            "extra": "392995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 91256,
            "unit": "ns/op",
            "extra": "392995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1026.41,
            "unit": "MB/s",
            "extra": "392995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112852,
            "unit": "B/op",
            "extra": "392995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "392995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 93225,
            "unit": "ns/op\t1005.23 MB/s\t  112877 B/op\t     503 allocs/op",
            "extra": "396410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 93225,
            "unit": "ns/op",
            "extra": "396410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1005.23,
            "unit": "MB/s",
            "extra": "396410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112877,
            "unit": "B/op",
            "extra": "396410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "396410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2944458,
            "unit": "ns/op\t1017.85 MB/s\t 3479990 B/op\t   16035 allocs/op",
            "extra": "12729 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2944458,
            "unit": "ns/op",
            "extra": "12729 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1017.85,
            "unit": "MB/s",
            "extra": "12729 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3479990,
            "unit": "B/op",
            "extra": "12729 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12729 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 25417613,
            "unit": "ns/op\t 943.28 MB/s\t27676968 B/op\t  128260 allocs/op",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 25417613,
            "unit": "ns/op",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 943.28,
            "unit": "MB/s",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676968,
            "unit": "B/op",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1504 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 23.61,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 23.61,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "911be4af32c5c41b1f4938da39be94b999d50599",
          "message": "fix(service): add deterministic ordering to ListTools pagination (#865)",
          "timestamp": "2026-11-30T14:35:48+08:00",
          "tree_id": "d9c8da9e27a2e3bbe3c72373fd9189fa0da06524",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/911be4af32c5c41b1f4938da39be94b999d50599"
        },
        "date": 1796021115154,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 129337809,
            "unit": "ns/op\t 810.73 MB/s\t213152024 B/op\t    1897 allocs/op",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 129337809,
            "unit": "ns/op",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 810.73,
            "unit": "MB/s",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213152024,
            "unit": "B/op",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "274 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1655210,
            "unit": "ns/op\t1810.46 MB/s\t 3461586 B/op\t   16035 allocs/op",
            "extra": "21424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1655210,
            "unit": "ns/op",
            "extra": "21424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1810.46,
            "unit": "MB/s",
            "extra": "21424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3461586,
            "unit": "B/op",
            "extra": "21424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "21424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 12189,
            "unit": "ns/op\t 854.55 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "2932730 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 12189,
            "unit": "ns/op",
            "extra": "2932730 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 854.55,
            "unit": "MB/s",
            "extra": "2932730 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "2932730 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2932730 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11800,
            "unit": "ns/op\t 886.60 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "2919360 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11800,
            "unit": "ns/op",
            "extra": "2919360 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 886.6,
            "unit": "MB/s",
            "extra": "2919360 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "2919360 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2919360 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 357716,
            "unit": "ns/op\t 930.93 MB/s\t  383723 B/op\t    1634 allocs/op",
            "extra": "103814 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 357716,
            "unit": "ns/op",
            "extra": "103814 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 930.93,
            "unit": "MB/s",
            "extra": "103814 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383723,
            "unit": "B/op",
            "extra": "103814 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "103814 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2982995,
            "unit": "ns/op\t 893.02 MB/s\t 3055031 B/op\t   13059 allocs/op",
            "extra": "12850 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2982995,
            "unit": "ns/op",
            "extra": "12850 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 893.02,
            "unit": "MB/s",
            "extra": "12850 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3055031,
            "unit": "B/op",
            "extra": "12850 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "12850 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 100769,
            "unit": "ns/op\t 929.51 MB/s\t  112852 B/op\t     503 allocs/op",
            "extra": "352874 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 100769,
            "unit": "ns/op",
            "extra": "352874 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 929.51,
            "unit": "MB/s",
            "extra": "352874 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112852,
            "unit": "B/op",
            "extra": "352874 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "352874 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 100287,
            "unit": "ns/op\t 934.44 MB/s\t  112878 B/op\t     503 allocs/op",
            "extra": "368212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 100287,
            "unit": "ns/op",
            "extra": "368212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 934.44,
            "unit": "MB/s",
            "extra": "368212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112878,
            "unit": "B/op",
            "extra": "368212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "368212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2934819,
            "unit": "ns/op\t1021.19 MB/s\t 3465739 B/op\t   16035 allocs/op",
            "extra": "12020 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2934819,
            "unit": "ns/op",
            "extra": "12020 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1021.19,
            "unit": "MB/s",
            "extra": "12020 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3465739,
            "unit": "B/op",
            "extra": "12020 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12020 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 22318156,
            "unit": "ns/op\t1074.28 MB/s\t27676967 B/op\t  128260 allocs/op",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 22318156,
            "unit": "ns/op",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1074.28,
            "unit": "MB/s",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676967,
            "unit": "B/op",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1615 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.29,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.29,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3489161689@qq.com",
            "name": "JQuery",
            "username": "juemimgcd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f16f36030f89484b8d0bec217e64d5010f3ac1e",
          "message": "fix(runtime): pass the tiktoken cache directory to local plugins (#861)\n\nCo-authored-by: juemimgcd <juemimgcd@users.noreply.github.com>",
          "timestamp": "2026-12-09T10:40:57+08:00",
          "tree_id": "86e3a291cb18bf3f55d09cde3aad16a8bedaad98",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5f16f36030f89484b8d0bec217e64d5010f3ac1e"
        },
        "date": 1796784595526,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 123611797,
            "unit": "ns/op\t 848.28 MB/s\t213793456 B/op\t    1897 allocs/op",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 123611797,
            "unit": "ns/op",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 848.28,
            "unit": "MB/s",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213793456,
            "unit": "B/op",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "296 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1559645,
            "unit": "ns/op\t1921.40 MB/s\t 3464311 B/op\t   16035 allocs/op",
            "extra": "23942 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1559645,
            "unit": "ns/op",
            "extra": "23942 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1921.4,
            "unit": "MB/s",
            "extra": "23942 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3464311,
            "unit": "B/op",
            "extra": "23942 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "23942 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 12026,
            "unit": "ns/op\t 866.10 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "2967302 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 12026,
            "unit": "ns/op",
            "extra": "2967302 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 866.1,
            "unit": "MB/s",
            "extra": "2967302 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "2967302 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2967302 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 12432,
            "unit": "ns/op\t 841.56 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "2825103 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 12432,
            "unit": "ns/op",
            "extra": "2825103 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 841.56,
            "unit": "MB/s",
            "extra": "2825103 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "2825103 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2825103 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 377640,
            "unit": "ns/op\t 881.82 MB/s\t  383721 B/op\t    1634 allocs/op",
            "extra": "97836 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 377640,
            "unit": "ns/op",
            "extra": "97836 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 881.82,
            "unit": "MB/s",
            "extra": "97836 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383721,
            "unit": "B/op",
            "extra": "97836 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "97836 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2923028,
            "unit": "ns/op\t 911.34 MB/s\t 3055112 B/op\t   13059 allocs/op",
            "extra": "12531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2923028,
            "unit": "ns/op",
            "extra": "12531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 911.34,
            "unit": "MB/s",
            "extra": "12531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3055112,
            "unit": "B/op",
            "extra": "12531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "12531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 107947,
            "unit": "ns/op\t 867.70 MB/s\t  112864 B/op\t     503 allocs/op",
            "extra": "305476 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 107947,
            "unit": "ns/op",
            "extra": "305476 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 867.7,
            "unit": "MB/s",
            "extra": "305476 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112864,
            "unit": "B/op",
            "extra": "305476 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "305476 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 101240,
            "unit": "ns/op\t 925.64 MB/s\t  112838 B/op\t     503 allocs/op",
            "extra": "346400 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 101240,
            "unit": "ns/op",
            "extra": "346400 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 925.64,
            "unit": "MB/s",
            "extra": "346400 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112838,
            "unit": "B/op",
            "extra": "346400 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "346400 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 3023977,
            "unit": "ns/op\t 991.08 MB/s\t 3471771 B/op\t   16035 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 3023977,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 991.08,
            "unit": "MB/s",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3471771,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 23479371,
            "unit": "ns/op\t1021.15 MB/s\t27722201 B/op\t  128260 allocs/op",
            "extra": "1484 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 23479371,
            "unit": "ns/op",
            "extra": "1484 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1021.15,
            "unit": "MB/s",
            "extra": "1484 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27722201,
            "unit": "B/op",
            "extra": "1484 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1484 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.68,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.68,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "82875882+pcbeingused33@users.noreply.github.com",
            "name": "Alex Castillo González",
            "username": "pcbeingused33"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78a9336d795f56118ce8ddd72bf7f3e7a63f1914",
          "message": "fix(cache): stabilize model installation pagination (#868)",
          "timestamp": "2026-12-09T10:51:45+08:00",
          "tree_id": "deb21e78d04a81f095a1d5f71174c1a1b27027e9",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/78a9336d795f56118ce8ddd72bf7f3e7a63f1914"
        },
        "date": 1796785334159,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 121852793,
            "unit": "ns/op\t 860.53 MB/s\t213691806 B/op\t    1897 allocs/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 121852793,
            "unit": "ns/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 860.53,
            "unit": "MB/s",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213691806,
            "unit": "B/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1471539,
            "unit": "ns/op\t2036.44 MB/s\t 3465304 B/op\t   16035 allocs/op",
            "extra": "24256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1471539,
            "unit": "ns/op",
            "extra": "24256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 2036.44,
            "unit": "MB/s",
            "extra": "24256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3465304,
            "unit": "B/op",
            "extra": "24256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "24256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 10980,
            "unit": "ns/op\t 948.64 MB/s\t   12389 B/op\t      53 allocs/op",
            "extra": "3261410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 10980,
            "unit": "ns/op",
            "extra": "3261410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 948.64,
            "unit": "MB/s",
            "extra": "3261410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12389,
            "unit": "B/op",
            "extra": "3261410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3261410 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11159,
            "unit": "ns/op\t 937.57 MB/s\t   12389 B/op\t      53 allocs/op",
            "extra": "3224784 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11159,
            "unit": "ns/op",
            "extra": "3224784 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 937.57,
            "unit": "MB/s",
            "extra": "3224784 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12389,
            "unit": "B/op",
            "extra": "3224784 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3224784 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 330604,
            "unit": "ns/op\t1007.27 MB/s\t  383581 B/op\t    1634 allocs/op",
            "extra": "108718 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 330604,
            "unit": "ns/op",
            "extra": "108718 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1007.27,
            "unit": "MB/s",
            "extra": "108718 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383581,
            "unit": "B/op",
            "extra": "108718 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "108718 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2667243,
            "unit": "ns/op\t 998.74 MB/s\t 3078074 B/op\t   13059 allocs/op",
            "extra": "13405 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2667243,
            "unit": "ns/op",
            "extra": "13405 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 998.74,
            "unit": "MB/s",
            "extra": "13405 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3078074,
            "unit": "B/op",
            "extra": "13405 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "13405 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 93786,
            "unit": "ns/op\t 998.72 MB/s\t  112851 B/op\t     503 allocs/op",
            "extra": "384841 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 93786,
            "unit": "ns/op",
            "extra": "384841 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 998.72,
            "unit": "MB/s",
            "extra": "384841 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112851,
            "unit": "B/op",
            "extra": "384841 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "384841 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 94314,
            "unit": "ns/op\t 993.62 MB/s\t  112837 B/op\t     503 allocs/op",
            "extra": "385934 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 94314,
            "unit": "ns/op",
            "extra": "385934 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 993.62,
            "unit": "MB/s",
            "extra": "385934 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112837,
            "unit": "B/op",
            "extra": "385934 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "385934 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2964429,
            "unit": "ns/op\t1010.99 MB/s\t 3499961 B/op\t   16035 allocs/op",
            "extra": "12240 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2964429,
            "unit": "ns/op",
            "extra": "12240 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1010.99,
            "unit": "MB/s",
            "extra": "12240 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3499961,
            "unit": "B/op",
            "extra": "12240 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12240 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 21831837,
            "unit": "ns/op\t1098.21 MB/s\t27676957 B/op\t  128260 allocs/op",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 21831837,
            "unit": "ns/op",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1098.21,
            "unit": "MB/s",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676957,
            "unit": "B/op",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1624 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.84,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.84,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7aa2a3fe4fdb83b93e180f5775fb5a0e547c62b8",
          "message": "fix: reject duplicate plugin package paths before checksum calculation (#874)",
          "timestamp": "2026-12-10T20:07:57+08:00",
          "tree_id": "447733bb403c272c289e7c20ce5be76a049b225d",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/7aa2a3fe4fdb83b93e180f5775fb5a0e547c62b8"
        },
        "date": 1796905055120,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 199452319,
            "unit": "ns/op\t 525.73 MB/s\t213648246 B/op\t    1897 allocs/op",
            "extra": "180 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 199452319,
            "unit": "ns/op",
            "extra": "180 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 525.73,
            "unit": "MB/s",
            "extra": "180 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213648246,
            "unit": "B/op",
            "extra": "180 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "180 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2176907,
            "unit": "ns/op\t1376.59 MB/s\t 3462322 B/op\t   16035 allocs/op",
            "extra": "16580 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2176907,
            "unit": "ns/op",
            "extra": "16580 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1376.59,
            "unit": "MB/s",
            "extra": "16580 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3462322,
            "unit": "B/op",
            "extra": "16580 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "16580 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 16076,
            "unit": "ns/op\t 647.93 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "2235426 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 16076,
            "unit": "ns/op",
            "extra": "2235426 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 647.93,
            "unit": "MB/s",
            "extra": "2235426 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "2235426 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2235426 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 16302,
            "unit": "ns/op\t 641.77 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "2213614 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 16302,
            "unit": "ns/op",
            "extra": "2213614 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 641.77,
            "unit": "MB/s",
            "extra": "2213614 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "2213614 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2213614 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 499863,
            "unit": "ns/op\t 666.20 MB/s\t  383669 B/op\t    1634 allocs/op",
            "extra": "71972 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 499863,
            "unit": "ns/op",
            "extra": "71972 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 666.2,
            "unit": "MB/s",
            "extra": "71972 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383669,
            "unit": "B/op",
            "extra": "71972 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "71972 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 3932280,
            "unit": "ns/op\t 677.44 MB/s\t 3053561 B/op\t   13059 allocs/op",
            "extra": "9192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 3932280,
            "unit": "ns/op",
            "extra": "9192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 677.44,
            "unit": "MB/s",
            "extra": "9192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3053561,
            "unit": "B/op",
            "extra": "9192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "9192 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 139155,
            "unit": "ns/op\t 673.10 MB/s\t  112840 B/op\t     503 allocs/op",
            "extra": "258555 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 139155,
            "unit": "ns/op",
            "extra": "258555 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 673.1,
            "unit": "MB/s",
            "extra": "258555 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112840,
            "unit": "B/op",
            "extra": "258555 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "258555 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 140396,
            "unit": "ns/op\t 667.48 MB/s\t  112851 B/op\t     503 allocs/op",
            "extra": "256165 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 140396,
            "unit": "ns/op",
            "extra": "256165 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 667.48,
            "unit": "MB/s",
            "extra": "256165 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112851,
            "unit": "B/op",
            "extra": "256165 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "256165 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 4249745,
            "unit": "ns/op\t 705.22 MB/s\t 3468838 B/op\t   16035 allocs/op",
            "extra": "8414 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 4249745,
            "unit": "ns/op",
            "extra": "8414 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 705.22,
            "unit": "MB/s",
            "extra": "8414 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3468838,
            "unit": "B/op",
            "extra": "8414 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "8414 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 32759328,
            "unit": "ns/op\t 731.88 MB/s\t27676956 B/op\t  128260 allocs/op",
            "extra": "1090 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 32759328,
            "unit": "ns/op",
            "extra": "1090 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 731.88,
            "unit": "MB/s",
            "extra": "1090 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676956,
            "unit": "B/op",
            "extra": "1090 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1090 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.99,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.99,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "byron@dify.ai",
            "name": "Byron.wang",
            "username": "41tair"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ae7a2e301876efe16d82869085eaad09741f9c3",
          "message": "fix: stop plugin installation when runner lookup fails (#875)\n\n* fix: reject duplicate plugin package paths before checksum calculation\n\n* fix: stop plugin installation when runner lookup fails\n\n* docs: Dosu updates for PR #875\n\n---------\n\nCo-authored-by: dosubot[bot] <131922026+dosubot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-11T11:04:45+08:00",
          "tree_id": "8cfacc989c922cf6c4947bedc1448f5e5acf0829",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/2ae7a2e301876efe16d82869085eaad09741f9c3"
        },
        "date": 1796958801267,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 122403763,
            "unit": "ns/op\t 856.65 MB/s\t212038878 B/op\t    1895 allocs/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 122403763,
            "unit": "ns/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 856.65,
            "unit": "MB/s",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212038878,
            "unit": "B/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1895,
            "unit": "allocs/op",
            "extra": "292 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1642388,
            "unit": "ns/op\t1824.60 MB/s\t 3461543 B/op\t   16035 allocs/op",
            "extra": "22654 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1642388,
            "unit": "ns/op",
            "extra": "22654 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1824.6,
            "unit": "MB/s",
            "extra": "22654 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3461543,
            "unit": "B/op",
            "extra": "22654 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "22654 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11896,
            "unit": "ns/op\t 875.59 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "2961092 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11896,
            "unit": "ns/op",
            "extra": "2961092 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 875.59,
            "unit": "MB/s",
            "extra": "2961092 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "2961092 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2961092 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11936,
            "unit": "ns/op\t 876.53 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "2957266 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11936,
            "unit": "ns/op",
            "extra": "2957266 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 876.53,
            "unit": "MB/s",
            "extra": "2957266 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "2957266 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2957266 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 359436,
            "unit": "ns/op\t 926.48 MB/s\t  383622 B/op\t    1634 allocs/op",
            "extra": "102279 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 359436,
            "unit": "ns/op",
            "extra": "102279 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 926.48,
            "unit": "MB/s",
            "extra": "102279 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383622,
            "unit": "B/op",
            "extra": "102279 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "102279 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2869725,
            "unit": "ns/op\t 928.27 MB/s\t 3065987 B/op\t   13059 allocs/op",
            "extra": "12991 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2869725,
            "unit": "ns/op",
            "extra": "12991 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 928.27,
            "unit": "MB/s",
            "extra": "12991 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3065987,
            "unit": "B/op",
            "extra": "12991 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "12991 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 105319,
            "unit": "ns/op\t 889.36 MB/s\t  112834 B/op\t     503 allocs/op",
            "extra": "350996 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 105319,
            "unit": "ns/op",
            "extra": "350996 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 889.36,
            "unit": "MB/s",
            "extra": "350996 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112834,
            "unit": "B/op",
            "extra": "350996 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "350996 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 107508,
            "unit": "ns/op\t 871.68 MB/s\t  112836 B/op\t     503 allocs/op",
            "extra": "343088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 107508,
            "unit": "ns/op",
            "extra": "343088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 871.68,
            "unit": "MB/s",
            "extra": "343088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112836,
            "unit": "B/op",
            "extra": "343088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "343088 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 3118120,
            "unit": "ns/op\t 961.16 MB/s\t 3468410 B/op\t   16035 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 3118120,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 961.16,
            "unit": "MB/s",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3468410,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 23260017,
            "unit": "ns/op\t1030.78 MB/s\t27676966 B/op\t  128260 allocs/op",
            "extra": "1522 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 23260017,
            "unit": "ns/op",
            "extra": "1522 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1030.78,
            "unit": "MB/s",
            "extra": "1522 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676966,
            "unit": "B/op",
            "extra": "1522 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1522 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.24,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.24,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "31929997+FFXN@users.noreply.github.com",
            "name": "FFXN",
            "username": "FFXN"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5f4531203a4f169410e15a60147a62d648369f45",
          "message": "fix(redis): recover when maintenance notifications are unsupported (#878)",
          "timestamp": "2026-12-15T15:25:56+08:00",
          "tree_id": "19dd63eaf0b561f72ee2a99109b89bb28341e564",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/5f4531203a4f169410e15a60147a62d648369f45"
        },
        "date": 1797320123786,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 121945339,
            "unit": "ns/op\t 859.87 MB/s\t213829738 B/op\t    1897 allocs/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 121945339,
            "unit": "ns/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 859.87,
            "unit": "MB/s",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213829738,
            "unit": "B/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1556014,
            "unit": "ns/op\t1925.88 MB/s\t 3461498 B/op\t   16035 allocs/op",
            "extra": "24133 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1556014,
            "unit": "ns/op",
            "extra": "24133 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1925.88,
            "unit": "MB/s",
            "extra": "24133 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3461498,
            "unit": "B/op",
            "extra": "24133 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "24133 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11954,
            "unit": "ns/op\t 871.38 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3057949 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11954,
            "unit": "ns/op",
            "extra": "3057949 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 871.38,
            "unit": "MB/s",
            "extra": "3057949 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3057949 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3057949 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 12307,
            "unit": "ns/op\t 850.10 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "2984594 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 12307,
            "unit": "ns/op",
            "extra": "2984594 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 850.1,
            "unit": "MB/s",
            "extra": "2984594 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "2984594 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "2984594 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 330949,
            "unit": "ns/op\t1006.22 MB/s\t  383600 B/op\t    1634 allocs/op",
            "extra": "108721 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 330949,
            "unit": "ns/op",
            "extra": "108721 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1006.22,
            "unit": "MB/s",
            "extra": "108721 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383600,
            "unit": "B/op",
            "extra": "108721 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "108721 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2642632,
            "unit": "ns/op\t1008.04 MB/s\t 3073426 B/op\t   13059 allocs/op",
            "extra": "13570 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2642632,
            "unit": "ns/op",
            "extra": "13570 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1008.04,
            "unit": "MB/s",
            "extra": "13570 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3073426,
            "unit": "B/op",
            "extra": "13570 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "13570 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 92880,
            "unit": "ns/op\t1008.46 MB/s\t  112831 B/op\t     503 allocs/op",
            "extra": "390001 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 92880,
            "unit": "ns/op",
            "extra": "390001 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1008.46,
            "unit": "MB/s",
            "extra": "390001 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112831,
            "unit": "B/op",
            "extra": "390001 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "390001 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 93177,
            "unit": "ns/op\t1005.74 MB/s\t  112873 B/op\t     503 allocs/op",
            "extra": "386619 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 93177,
            "unit": "ns/op",
            "extra": "386619 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1005.74,
            "unit": "MB/s",
            "extra": "386619 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112873,
            "unit": "B/op",
            "extra": "386619 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "386619 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2828876,
            "unit": "ns/op\t1059.43 MB/s\t 3484605 B/op\t   16035 allocs/op",
            "extra": "12732 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2828876,
            "unit": "ns/op",
            "extra": "12732 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1059.43,
            "unit": "MB/s",
            "extra": "12732 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3484605,
            "unit": "B/op",
            "extra": "12732 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12732 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 21696028,
            "unit": "ns/op\t1105.08 MB/s\t27717448 B/op\t  128260 allocs/op",
            "extra": "1658 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 21696028,
            "unit": "ns/op",
            "extra": "1658 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1105.08,
            "unit": "MB/s",
            "extra": "1658 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27717448,
            "unit": "B/op",
            "extra": "1658 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1658 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.5,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.5,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "31929997+FFXN@users.noreply.github.com",
            "name": "FFXN",
            "username": "FFXN"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0fc1e8b2bbae5378d9f2b4797cbdd60d357ce2de",
          "message": "fix(plugin-manager): preserve verified plugin packages (#879)",
          "timestamp": "2026-12-15T18:45:38+08:00",
          "tree_id": "b08994d2371fc06e6b63dac6fec45269267c9168",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/0fc1e8b2bbae5378d9f2b4797cbdd60d357ce2de"
        },
        "date": 1797332138932,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 117202788,
            "unit": "ns/op\t 894.67 MB/s\t214364370 B/op\t    1897 allocs/op",
            "extra": "302 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 117202788,
            "unit": "ns/op",
            "extra": "302 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 894.67,
            "unit": "MB/s",
            "extra": "302 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214364370,
            "unit": "B/op",
            "extra": "302 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "302 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1437263,
            "unit": "ns/op\t2085.00 MB/s\t 3461139 B/op\t   16035 allocs/op",
            "extra": "24908 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1437263,
            "unit": "ns/op",
            "extra": "24908 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 2085,
            "unit": "MB/s",
            "extra": "24908 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3461139,
            "unit": "B/op",
            "extra": "24908 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "24908 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 10875,
            "unit": "ns/op\t 957.77 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3316087 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 10875,
            "unit": "ns/op",
            "extra": "3316087 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 957.77,
            "unit": "MB/s",
            "extra": "3316087 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3316087 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3316087 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11065,
            "unit": "ns/op\t 945.54 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3259256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11065,
            "unit": "ns/op",
            "extra": "3259256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 945.54,
            "unit": "MB/s",
            "extra": "3259256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3259256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3259256 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 333542,
            "unit": "ns/op\t 998.40 MB/s\t  383581 B/op\t    1634 allocs/op",
            "extra": "109339 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 333542,
            "unit": "ns/op",
            "extra": "109339 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 998.4,
            "unit": "MB/s",
            "extra": "109339 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383581,
            "unit": "B/op",
            "extra": "109339 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "109339 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2619287,
            "unit": "ns/op\t1017.03 MB/s\t 3068852 B/op\t   13059 allocs/op",
            "extra": "13760 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2619287,
            "unit": "ns/op",
            "extra": "13760 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1017.03,
            "unit": "MB/s",
            "extra": "13760 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3068852,
            "unit": "B/op",
            "extra": "13760 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "13760 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 91993,
            "unit": "ns/op\t1018.18 MB/s\t  112894 B/op\t     503 allocs/op",
            "extra": "388252 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 91993,
            "unit": "ns/op",
            "extra": "388252 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1018.18,
            "unit": "MB/s",
            "extra": "388252 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112894,
            "unit": "B/op",
            "extra": "388252 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "388252 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 92398,
            "unit": "ns/op\t1014.22 MB/s\t  112921 B/op\t     503 allocs/op",
            "extra": "385982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 92398,
            "unit": "ns/op",
            "extra": "385982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1014.22,
            "unit": "MB/s",
            "extra": "385982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112921,
            "unit": "B/op",
            "extra": "385982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "385982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2783270,
            "unit": "ns/op\t1076.79 MB/s\t 3494499 B/op\t   16035 allocs/op",
            "extra": "12982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2783270,
            "unit": "ns/op",
            "extra": "12982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1076.79,
            "unit": "MB/s",
            "extra": "12982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3494499,
            "unit": "B/op",
            "extra": "12982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12982 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 21528879,
            "unit": "ns/op\t1113.66 MB/s\t27676958 B/op\t  128260 allocs/op",
            "extra": "1674 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 21528879,
            "unit": "ns/op",
            "extra": "1674 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1113.66,
            "unit": "MB/s",
            "extra": "1674 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676958,
            "unit": "B/op",
            "extra": "1674 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1674 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.29,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.29,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "40939515+xhdnoah@users.noreply.github.com",
            "name": "xhdnoah",
            "username": "xhdnoah"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3a76814079227405e54de6bade3d0dd7b4a82345",
          "message": "fix(deps): update golang.org/x/net to v0.64.0 (#881)",
          "timestamp": "2026-12-16T17:25:47+08:00",
          "tree_id": "fe2e21da9cd1a76f0f0b056130e3dd5dcda3c207",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/3a76814079227405e54de6bade3d0dd7b4a82345"
        },
        "date": 1797413686733,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 119143620,
            "unit": "ns/op\t 880.09 MB/s\t213803386 B/op\t    1897 allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 119143620,
            "unit": "ns/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 880.09,
            "unit": "MB/s",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213803386,
            "unit": "B/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1448996,
            "unit": "ns/op\t2068.12 MB/s\t 3462154 B/op\t   16035 allocs/op",
            "extra": "24854 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1448996,
            "unit": "ns/op",
            "extra": "24854 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 2068.12,
            "unit": "MB/s",
            "extra": "24854 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3462154,
            "unit": "B/op",
            "extra": "24854 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "24854 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 10971,
            "unit": "ns/op\t 949.38 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3287623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 10971,
            "unit": "ns/op",
            "extra": "3287623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 949.38,
            "unit": "MB/s",
            "extra": "3287623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3287623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3287623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11134,
            "unit": "ns/op\t 939.68 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3231585 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11134,
            "unit": "ns/op",
            "extra": "3231585 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 939.68,
            "unit": "MB/s",
            "extra": "3231585 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3231585 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3231585 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 328977,
            "unit": "ns/op\t1012.26 MB/s\t  383620 B/op\t    1634 allocs/op",
            "extra": "109341 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 328977,
            "unit": "ns/op",
            "extra": "109341 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1012.26,
            "unit": "MB/s",
            "extra": "109341 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383620,
            "unit": "B/op",
            "extra": "109341 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "109341 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2820580,
            "unit": "ns/op\t 944.45 MB/s\t 3060970 B/op\t   13059 allocs/op",
            "extra": "12777 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2820580,
            "unit": "ns/op",
            "extra": "12777 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 944.45,
            "unit": "MB/s",
            "extra": "12777 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3060970,
            "unit": "B/op",
            "extra": "12777 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "12777 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 91871,
            "unit": "ns/op\t1019.54 MB/s\t  112860 B/op\t     503 allocs/op",
            "extra": "413019 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 91871,
            "unit": "ns/op",
            "extra": "413019 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1019.54,
            "unit": "MB/s",
            "extra": "413019 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112860,
            "unit": "B/op",
            "extra": "413019 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "413019 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 96509,
            "unit": "ns/op\t 971.02 MB/s\t  112863 B/op\t     503 allocs/op",
            "extra": "379347 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 96509,
            "unit": "ns/op",
            "extra": "379347 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 971.02,
            "unit": "MB/s",
            "extra": "379347 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112863,
            "unit": "B/op",
            "extra": "379347 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "379347 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 3058080,
            "unit": "ns/op\t 980.03 MB/s\t 3471772 B/op\t   16035 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 3058080,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 980.03,
            "unit": "MB/s",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3471772,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 24090013,
            "unit": "ns/op\t 995.26 MB/s\t27676962 B/op\t  128260 allocs/op",
            "extra": "1503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 24090013,
            "unit": "ns/op",
            "extra": "1503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 995.26,
            "unit": "MB/s",
            "extra": "1503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676962,
            "unit": "B/op",
            "extra": "1503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1503 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 20.09,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 20.09,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wylswz@163.com",
            "name": "Yunlu Wen",
            "username": "wylswz"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6717900b0283df29f12a93013330b074b0bf686c",
          "message": "feat(local_runtime)!: add isolated plugin runtime proxy settings (#882)\n\n* feat(local_runtime): add plugin runtime proxy settings\n\nAdd PLUGIN_RUNTIME_HTTP_PROXY, PLUGIN_RUNTIME_HTTPS_PROXY and\nPLUGIN_RUNTIME_NO_PROXY. When either proxy is set, local plugin processes\nuse exactly these values instead of the daemon proxy settings, so plugin\nHTTP(S) traffic can be routed through an SSRF filtering proxy while the\ndaemon itself and dependency installation keep their own settings.\n\nBoth letter cases are written because Python's urllib prefers the\nlowercase names, a single configured proxy covers both schemes, and an\nempty PLUGIN_RUNTIME_NO_PROXY clears any inherited bypass list.\n\n* feat(local_runtime)!: isolate plugin runtime proxy from daemon proxy\n\nStop inheriting daemon HTTP_PROXY/HTTPS_PROXY/NO_PROXY (both config and environment) in local plugin subprocesses. Plugin processes now only receive proxy variables when PLUGIN_RUNTIME_HTTP_PROXY or PLUGIN_RUNTIME_HTTPS_PROXY is explicitly configured.\n\n* refactor(local_runtime): map plugin runtime proxy vars 1-to-1 without scheme fallback",
          "timestamp": "2026-12-18T16:30:43+08:00",
          "tree_id": "a0fc2359c0c1f43cfe1295d9a117ee01c157d7f3",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/6717900b0283df29f12a93013330b074b0bf686c"
        },
        "date": 1797583233563,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 121538052,
            "unit": "ns/op\t 862.76 MB/s\t213154254 B/op\t    1896 allocs/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 121538052,
            "unit": "ns/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 862.76,
            "unit": "MB/s",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213154254,
            "unit": "B/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "291 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1499986,
            "unit": "ns/op\t1997.82 MB/s\t 3461151 B/op\t   16035 allocs/op",
            "extra": "24080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1499986,
            "unit": "ns/op",
            "extra": "24080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1997.82,
            "unit": "MB/s",
            "extra": "24080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3461151,
            "unit": "B/op",
            "extra": "24080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "24080 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11372,
            "unit": "ns/op\t 915.96 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3139419 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11372,
            "unit": "ns/op",
            "extra": "3139419 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 915.96,
            "unit": "MB/s",
            "extra": "3139419 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3139419 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3139419 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11413,
            "unit": "ns/op\t 916.69 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3152209 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11413,
            "unit": "ns/op",
            "extra": "3152209 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 916.69,
            "unit": "MB/s",
            "extra": "3152209 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3152209 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3152209 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 338913,
            "unit": "ns/op\t 982.58 MB/s\t  383621 B/op\t    1634 allocs/op",
            "extra": "106495 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 338913,
            "unit": "ns/op",
            "extra": "106495 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 982.58,
            "unit": "MB/s",
            "extra": "106495 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383621,
            "unit": "B/op",
            "extra": "106495 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "106495 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2723193,
            "unit": "ns/op\t 978.22 MB/s\t 3064413 B/op\t   13059 allocs/op",
            "extra": "13276 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2723193,
            "unit": "ns/op",
            "extra": "13276 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 978.22,
            "unit": "MB/s",
            "extra": "13276 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3064413,
            "unit": "B/op",
            "extra": "13276 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "13276 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 94698,
            "unit": "ns/op\t 989.10 MB/s\t  112845 B/op\t     503 allocs/op",
            "extra": "380496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 94698,
            "unit": "ns/op",
            "extra": "380496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 989.1,
            "unit": "MB/s",
            "extra": "380496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112845,
            "unit": "B/op",
            "extra": "380496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "380496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 95315,
            "unit": "ns/op\t 983.19 MB/s\t  112864 B/op\t     503 allocs/op",
            "extra": "377492 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 95315,
            "unit": "ns/op",
            "extra": "377492 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 983.19,
            "unit": "MB/s",
            "extra": "377492 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112864,
            "unit": "B/op",
            "extra": "377492 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "377492 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2881654,
            "unit": "ns/op\t1040.03 MB/s\t 3479076 B/op\t   16035 allocs/op",
            "extra": "12445 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2881654,
            "unit": "ns/op",
            "extra": "12445 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1040.03,
            "unit": "MB/s",
            "extra": "12445 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3479076,
            "unit": "B/op",
            "extra": "12445 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12445 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 22162705,
            "unit": "ns/op\t1081.81 MB/s\t27676965 B/op\t  128260 allocs/op",
            "extra": "1623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 22162705,
            "unit": "ns/op",
            "extra": "1623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1081.81,
            "unit": "MB/s",
            "extra": "1623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676965,
            "unit": "B/op",
            "extra": "1623 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1623 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.73,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.73,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "131922026+dosubot[bot]@users.noreply.github.com",
            "name": "dosubot[bot]",
            "username": "dosubot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "109287cad6f398af6c61f7d2880ed611358987a5",
          "message": "docs: clarify proxy configuration for local plugin processes (#883)\n\n* docs: clarify proxy configuration for local plugin processes\n\n* docs: explain proxy settings for local plugin runtimes\n\n---------\n\nCo-authored-by: dosubot[bot] <131922026+dosubot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-18T16:35:10+08:00",
          "tree_id": "e9a903002437899ee073a98973fe2c9041c16947",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/109287cad6f398af6c61f7d2880ed611358987a5"
        },
        "date": 1797583474607,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 119925086,
            "unit": "ns/op\t 874.36 MB/s\t213086942 B/op\t    1896 allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 119925086,
            "unit": "ns/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 874.36,
            "unit": "MB/s",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213086942,
            "unit": "B/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "295 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1546573,
            "unit": "ns/op\t1937.64 MB/s\t 3464352 B/op\t   16035 allocs/op",
            "extra": "23660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1546573,
            "unit": "ns/op",
            "extra": "23660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1937.64,
            "unit": "MB/s",
            "extra": "23660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3464352,
            "unit": "B/op",
            "extra": "23660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "23660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11682,
            "unit": "ns/op\t 891.63 MB/s\t   12389 B/op\t      53 allocs/op",
            "extra": "3069768 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11682,
            "unit": "ns/op",
            "extra": "3069768 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 891.63,
            "unit": "MB/s",
            "extra": "3069768 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12389,
            "unit": "B/op",
            "extra": "3069768 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3069768 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11724,
            "unit": "ns/op\t 892.37 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3065846 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11724,
            "unit": "ns/op",
            "extra": "3065846 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 892.37,
            "unit": "MB/s",
            "extra": "3065846 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3065846 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3065846 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 343622,
            "unit": "ns/op\t 969.11 MB/s\t  383621 B/op\t    1634 allocs/op",
            "extra": "104187 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 343622,
            "unit": "ns/op",
            "extra": "104187 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 969.11,
            "unit": "MB/s",
            "extra": "104187 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383621,
            "unit": "B/op",
            "extra": "104187 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "104187 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2734382,
            "unit": "ns/op\t 974.22 MB/s\t 3055602 B/op\t   13059 allocs/op",
            "extra": "13118 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2734382,
            "unit": "ns/op",
            "extra": "13118 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 974.22,
            "unit": "MB/s",
            "extra": "13118 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3055602,
            "unit": "B/op",
            "extra": "13118 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "13118 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 95168,
            "unit": "ns/op\t 984.22 MB/s\t  112841 B/op\t     503 allocs/op",
            "extra": "380270 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 95168,
            "unit": "ns/op",
            "extra": "380270 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 984.22,
            "unit": "MB/s",
            "extra": "380270 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112841,
            "unit": "B/op",
            "extra": "380270 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "380270 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 95550,
            "unit": "ns/op\t 980.77 MB/s\t  112842 B/op\t     503 allocs/op",
            "extra": "377503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 95550,
            "unit": "ns/op",
            "extra": "377503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 980.77,
            "unit": "MB/s",
            "extra": "377503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112842,
            "unit": "B/op",
            "extra": "377503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "377503 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2912288,
            "unit": "ns/op\t1029.09 MB/s\t 3465641 B/op\t   16035 allocs/op",
            "extra": "12280 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2912288,
            "unit": "ns/op",
            "extra": "12280 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1029.09,
            "unit": "MB/s",
            "extra": "12280 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3465641,
            "unit": "B/op",
            "extra": "12280 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12280 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 22224357,
            "unit": "ns/op\t1078.81 MB/s\t27718686 B/op\t  128260 allocs/op",
            "extra": "1609 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 22224357,
            "unit": "ns/op",
            "extra": "1609 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1078.81,
            "unit": "MB/s",
            "extra": "1609 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27718686,
            "unit": "B/op",
            "extra": "1609 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1609 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.83,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.83,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "916125788@qq.com",
            "name": "zyssyz123",
            "username": "zyssyz123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f27cfb06764446d0a73db8880711153555b477cf",
          "message": "fix(endpoint): cancel GET SSE sessions on disconnect and add disconnect policy (#877)\n\n* fix(endpoint): cancel disconnected GET event streams and expire sessions\n\nRespect route policies and exact operator overrides while retaining webhook and resumable stream sessions. Coordinate early response headers with disconnects, retry session eviction, correlate Lambda requests, and stop transaction heartbeats on every exit.\n\nRefs SNP-1445\n\n* docs: Dosu updates for PR #877\n\n---------\n\nCo-authored-by: dosubot[bot] <131922026+dosubot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-21T16:12:35+08:00",
          "tree_id": "518cb4936b9cad738dc7992866385e7b692692f7",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/f27cfb06764446d0a73db8880711153555b477cf"
        },
        "date": 1797841340731,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 120344666,
            "unit": "ns/op\t 871.31 MB/s\t213103965 B/op\t    1896 allocs/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 120344666,
            "unit": "ns/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 871.31,
            "unit": "MB/s",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 213103965,
            "unit": "B/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1478573,
            "unit": "ns/op\t2026.75 MB/s\t 3463212 B/op\t   16035 allocs/op",
            "extra": "24404 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1478573,
            "unit": "ns/op",
            "extra": "24404 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 2026.75,
            "unit": "MB/s",
            "extra": "24404 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3463212,
            "unit": "B/op",
            "extra": "24404 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "24404 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11020,
            "unit": "ns/op\t 945.21 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3249834 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11020,
            "unit": "ns/op",
            "extra": "3249834 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 945.21,
            "unit": "MB/s",
            "extra": "3249834 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3249834 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3249834 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11179,
            "unit": "ns/op\t 935.90 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3237511 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11179,
            "unit": "ns/op",
            "extra": "3237511 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 935.9,
            "unit": "MB/s",
            "extra": "3237511 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3237511 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3237511 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 333025,
            "unit": "ns/op\t 999.95 MB/s\t  383600 B/op\t    1634 allocs/op",
            "extra": "109042 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 333025,
            "unit": "ns/op",
            "extra": "109042 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 999.95,
            "unit": "MB/s",
            "extra": "109042 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383600,
            "unit": "B/op",
            "extra": "109042 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "109042 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2735974,
            "unit": "ns/op\t 973.65 MB/s\t 3066101 B/op\t   13059 allocs/op",
            "extra": "13466 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2735974,
            "unit": "ns/op",
            "extra": "13466 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 973.65,
            "unit": "MB/s",
            "extra": "13466 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3066101,
            "unit": "B/op",
            "extra": "13466 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "13466 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 93993,
            "unit": "ns/op\t 996.53 MB/s\t  112841 B/op\t     503 allocs/op",
            "extra": "375531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 93993,
            "unit": "ns/op",
            "extra": "375531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 996.53,
            "unit": "MB/s",
            "extra": "375531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112841,
            "unit": "B/op",
            "extra": "375531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "375531 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 92395,
            "unit": "ns/op\t1014.26 MB/s\t  112845 B/op\t     503 allocs/op",
            "extra": "386532 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 92395,
            "unit": "ns/op",
            "extra": "386532 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1014.26,
            "unit": "MB/s",
            "extra": "386532 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112845,
            "unit": "B/op",
            "extra": "386532 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "386532 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2810828,
            "unit": "ns/op\t1066.24 MB/s\t 3495086 B/op\t   16035 allocs/op",
            "extra": "12758 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2810828,
            "unit": "ns/op",
            "extra": "12758 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1066.24,
            "unit": "MB/s",
            "extra": "12758 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3495086,
            "unit": "B/op",
            "extra": "12758 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12758 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 21714393,
            "unit": "ns/op\t1104.15 MB/s\t27676960 B/op\t  128260 allocs/op",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 21714393,
            "unit": "ns/op",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1104.15,
            "unit": "MB/s",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676960,
            "unit": "B/op",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1660 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.49,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.49,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "106738229+ogaude@users.noreply.github.com",
            "name": "ogaude",
            "username": "ogaude"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48395c32af1a8eeba7e4fbbfc30f0220ee7e52a5",
          "message": "feat: support fr_FR plugin i18n locale (#867)\n\n* feat(entities): add fr_FR locale to I18nObject\n\nAdd an optional FrFr field (json/yaml key fr_FR, max 1024 chars) next to the\nexisting locales, fill it in NewI18nObject, and add French translations to the\ndefault model parameter templates. Unknown keys were previously dropped\nsilently, so fr_FR labels in plugin manifests were lost.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* feat(plugin): accept fr_FR for plugin lists and model icons\n\nAllow language=fr_FR on the plugin category list endpoint, localize list\nsearch with the fr_FR label, verify fr_FR model icons exist in the package and\nremap them to stored assets like the other locales.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* feat(cli): offer French README template in plugin init\n\nAdd fr_FR to the init language choices and readme language names, with a\ntemplates/readme/fr_FR.md matching the other localized templates.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* feat(cli): add French labels to plugin scaffold templates\n\nAdd fr_FR next to every pt_BR label in the python scaffold templates (tool,\ndatasource, trigger, agent strategy, endpoint group), so plugins created with\nplugin init ship French labels like they ship Portuguese and Japanese ones.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* feat(cli): complete French scaffold labels and align terminology\n\nAdd fr_FR to the template blocks that only carried zh_Hans/ja_JP (model\nprovider, agent provider/strategy identity, commented trigger OAuth example)\nand to the Top K / JSON Schema default parameter help. Use the wording of the\nFrench Dify console: \"Clé API\", \"ID client\", \"secret client\".\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* fix(entities): use \"jetons\" for tokens in French parameter labels\n\nMatch the French Dify console, which translates tokens as \"jetons\".\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-22T08:56:43+08:00",
          "tree_id": "fb61f241f578e89f7ab7ebe42440f5ec81501ae6",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/48395c32af1a8eeba7e4fbbfc30f0220ee7e52a5"
        },
        "date": 1797901579714,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 126364787,
            "unit": "ns/op\t 829.80 MB/s\t214043364 B/op\t    1897 allocs/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 126364787,
            "unit": "ns/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 829.8,
            "unit": "MB/s",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 214043364,
            "unit": "B/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1897,
            "unit": "allocs/op",
            "extra": "271 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1594867,
            "unit": "ns/op\t1878.97 MB/s\t 3461512 B/op\t   16035 allocs/op",
            "extra": "23644 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1594867,
            "unit": "ns/op",
            "extra": "23644 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1878.97,
            "unit": "MB/s",
            "extra": "23644 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3461512,
            "unit": "B/op",
            "extra": "23644 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "23644 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11452,
            "unit": "ns/op\t 909.57 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3168567 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11452,
            "unit": "ns/op",
            "extra": "3168567 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 909.57,
            "unit": "MB/s",
            "extra": "3168567 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3168567 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3168567 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 12183,
            "unit": "ns/op\t 858.73 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3035161 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 12183,
            "unit": "ns/op",
            "extra": "3035161 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 858.73,
            "unit": "MB/s",
            "extra": "3035161 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3035161 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3035161 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 364937,
            "unit": "ns/op\t 912.51 MB/s\t  383634 B/op\t    1634 allocs/op",
            "extra": "100297 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 364937,
            "unit": "ns/op",
            "extra": "100297 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 912.51,
            "unit": "MB/s",
            "extra": "100297 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383634,
            "unit": "B/op",
            "extra": "100297 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "100297 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2833150,
            "unit": "ns/op\t 940.26 MB/s\t 3058431 B/op\t   13059 allocs/op",
            "extra": "12592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2833150,
            "unit": "ns/op",
            "extra": "12592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 940.26,
            "unit": "MB/s",
            "extra": "12592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3058431,
            "unit": "B/op",
            "extra": "12592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13059,
            "unit": "allocs/op",
            "extra": "12592 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 101145,
            "unit": "ns/op\t 926.06 MB/s\t  112839 B/op\t     503 allocs/op",
            "extra": "363079 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 101145,
            "unit": "ns/op",
            "extra": "363079 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 926.06,
            "unit": "MB/s",
            "extra": "363079 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112839,
            "unit": "B/op",
            "extra": "363079 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "363079 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 104297,
            "unit": "ns/op\t 898.51 MB/s\t  112842 B/op\t     503 allocs/op",
            "extra": "347995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 104297,
            "unit": "ns/op",
            "extra": "347995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 898.51,
            "unit": "MB/s",
            "extra": "347995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112842,
            "unit": "B/op",
            "extra": "347995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "347995 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 3211517,
            "unit": "ns/op\t 933.21 MB/s\t 3470941 B/op\t   16035 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 3211517,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 933.21,
            "unit": "MB/s",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3470941,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 24317439,
            "unit": "ns/op\t 985.95 MB/s\t27676967 B/op\t  128260 allocs/op",
            "extra": "1417 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 24317439,
            "unit": "ns/op",
            "extra": "1417 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 985.95,
            "unit": "MB/s",
            "extra": "1417 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27676967,
            "unit": "B/op",
            "extra": "1417 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1417 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 21.35,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 21.35,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "guangyuli2026@gmail.com",
            "name": "guangyuli",
            "username": "guangyuli2026"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47d0cfc45645aa50adf2257eba48aac57b2e0ef3",
          "message": "fix(slim): validate PluginID in pluginWorkingPath (#870)",
          "timestamp": "2026-12-24T11:14:55+08:00",
          "tree_id": "fb3e66c539bed3d91965ed32985dc3d7918db566",
          "url": "https://github.com/langgenius/dify-plugin-daemon/commit/47d0cfc45645aa50adf2257eba48aac57b2e0ef3"
        },
        "date": 1798082624712,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel)",
            "value": 122010380,
            "unit": "ns/op\t 859.42 MB/s\t212695832 B/op\t    1896 allocs/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - ns/op",
            "value": 122010380,
            "unit": "ns/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - MB/s",
            "value": 859.42,
            "unit": "MB/s",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - B/op",
            "value": 212695832,
            "unit": "B/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkSplitTokenCountRequest100MiB (github.com/langgenius/dify-plugin-daemon/internal/core/io_tunnel) - allocs/op",
            "value": 1896,
            "unit": "allocs/op",
            "extra": "290 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 1494427,
            "unit": "ns/op\t2005.25 MB/s\t 3461878 B/op\t   16035 allocs/op",
            "extra": "23424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 1494427,
            "unit": "ns/op",
            "extra": "23424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 2005.25,
            "unit": "MB/s",
            "extra": "23424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3461878,
            "unit": "B/op",
            "extra": "23424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSONParallel (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "23424 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11043,
            "unit": "ns/op\t 943.23 MB/s\t   12390 B/op\t      53 allocs/op",
            "extra": "3231735 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11043,
            "unit": "ns/op",
            "extra": "3231735 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 943.23,
            "unit": "MB/s",
            "extra": "3231735 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12390,
            "unit": "B/op",
            "extra": "3231735 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3231735 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 11928,
            "unit": "ns/op\t 877.09 MB/s\t   12391 B/op\t      53 allocs/op",
            "extra": "3143474 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 11928,
            "unit": "ns/op",
            "extra": "3143474 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 877.09,
            "unit": "MB/s",
            "extra": "3143474 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 12391,
            "unit": "B/op",
            "extra": "3143474 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 53,
            "unit": "allocs/op",
            "extra": "3143474 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 380768,
            "unit": "ns/op\t 874.57 MB/s\t  383625 B/op\t    1634 allocs/op",
            "extra": "95816 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 380768,
            "unit": "ns/op",
            "extra": "95816 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 874.57,
            "unit": "MB/s",
            "extra": "95816 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 383625,
            "unit": "B/op",
            "extra": "95816 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 1634,
            "unit": "allocs/op",
            "extra": "95816 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 3007109,
            "unit": "ns/op\t 885.86 MB/s\t 3104680 B/op\t   13060 allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 3007109,
            "unit": "ns/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 885.86,
            "unit": "MB/s",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3104680,
            "unit": "B/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=10/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 13060,
            "unit": "allocs/op",
            "extra": "10000 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 93279,
            "unit": "ns/op\t1004.15 MB/s\t  112856 B/op\t     503 allocs/op",
            "extra": "383427 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 93279,
            "unit": "ns/op",
            "extra": "383427 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1004.15,
            "unit": "MB/s",
            "extra": "383427 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112856,
            "unit": "B/op",
            "extra": "383427 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=0 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "383427 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 93901,
            "unit": "ns/op\t 997.99 MB/s\t  112836 B/op\t     503 allocs/op",
            "extra": "384212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 93901,
            "unit": "ns/op",
            "extra": "384212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 997.99,
            "unit": "MB/s",
            "extra": "384212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 112836,
            "unit": "B/op",
            "extra": "384212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=1 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 503,
            "unit": "allocs/op",
            "extra": "384212 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 2842000,
            "unit": "ns/op\t1054.54 MB/s\t 3492444 B/op\t   16035 allocs/op",
            "extra": "12496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 2842000,
            "unit": "ns/op",
            "extra": "12496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1054.54,
            "unit": "MB/s",
            "extra": "12496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 3492444,
            "unit": "B/op",
            "extra": "12496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=32 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 16035,
            "unit": "allocs/op",
            "extra": "12496 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities)",
            "value": 22237778,
            "unit": "ns/op\t1078.16 MB/s\t27717847 B/op\t  128260 allocs/op",
            "extra": "1642 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - ns/op",
            "value": 22237778,
            "unit": "ns/op",
            "extra": "1642 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - MB/s",
            "value": 1078.16,
            "unit": "MB/s",
            "extra": "1642 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - B/op",
            "value": 27717847,
            "unit": "B/op",
            "extra": "1642 times\n2 procs"
          },
          {
            "name": "BenchmarkDeclarationJSON/models=100/page=256 (github.com/langgenius/dify-plugin-daemon/pkg/entities/plugin_entities) - allocs/op",
            "value": 128260,
            "unit": "allocs/op",
            "extra": "1642 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream)",
            "value": 19.4,
            "unit": "ns/op\t      15 B/op\t       0 allocs/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - ns/op",
            "value": 19.4,
            "unit": "ns/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - B/op",
            "value": 15,
            "unit": "B/op",
            "extra": "1000000000 times\n2 procs"
          },
          {
            "name": "BenchmarkStream (github.com/langgenius/dify-plugin-daemon/pkg/utils/stream) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "1000000000 times\n2 procs"
          }
        ]
      }
    ]
  }
}