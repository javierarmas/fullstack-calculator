# Fullstack Calculator

This project pairs a React and TypeScript frontend with a Go HTTP server. The Go `internal/calculator` package supports addition, subtraction, multiplication and division. The server currently exposes only the health check. The calculation endpoint and interactive controls are pending.

## Arithmetic

`calculator.Calculate(operation, a, b)` accepts `add`, `subtract`, `multiply` or `divide` and two finite `float64` operands. It returns a result and an error. Check the error before using the result. An unsupported operation, division by zero, a non-finite operand or a non-finite result produces an error.

The calculator preserves Go's floating-point precision without rounding for display. Decimal inputs such as 0.1 and 0.2 can introduce small representation errors. Run `go test -v ./internal/calculator` from `backend` to see the arithmetic cases.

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

Tests cover 87.0% of backend statements, including 100% of the calculator package, and 33.33% of frontend statements. See the [coverage report](COVERAGE.md) for scope, counts and reproduction steps.

## AI assistance

I used ChatGPT for requirements analysis and OpenAI Codex for planning, setup, implementation, testing and documentation. The [prompt log](PROMPTS.md) records the available prompts in their original language.
