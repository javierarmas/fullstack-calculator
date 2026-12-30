# Fullstack Calculator

This project pairs a React and TypeScript frontend with a Go HTTP server. The current setup includes a placeholder page, a health check and automated smoke tests. Arithmetic operations and calculator controls are pending.

## Run locally

Use Go 1.27 and Node.js 22.13 or newer in the Node 22 release line. The setup was tested with Go 1.27.5, Node.js 22.16.0 and npm 10.9.2.

Start the backend from the repository root in one terminal.

```sh
cd backend
go run .
```

Start Vite from the repository root in another terminal.

```sh
cd frontend
npm ci
npm run dev
```

Open [the frontend](http://localhost:5173/) to see the Calculator heading. Vite forwards requests under `/api` to Go. Both the [direct health check](http://127.0.0.1:8080/api/health) and the [proxied health check](http://localhost:5173/api/health) should return HTTP 200 and `{"status":"ok"}`.

## Verification

| Directory | Tests | Additional checks |
| --- | --- | --- |
| `backend` | `go test ./...` | `go vet ./...`, `go build .` |
| `frontend` | `npm test` | `npm run lint`, `npm run build` |

The setup tests cover 62.5% of backend statements and 33.33% of frontend statements. See the [coverage report](COVERAGE.md) for scope, counts and reproduction steps.

## AI assistance

I used ChatGPT for requirements analysis and OpenAI Codex for planning and setup. The [prompt log](PROMPTS.md) records the available prompts in their original language.
