# Fullstack Calculator

A responsive full-stack calculator built with React, TypeScript, and Go. It supports seven arithmetic operations through a REST API, with input validation, automated testing, and Docker support.

[Quick start with Docker](#quick-start-with-docker) · [Local development](#local-development) · [API reference](#api-reference) · [Coverage report](COVERAGE.md)

## Application preview

<p align="center">
  <img src="docs/images/calculator-light.png" width="300" alt="Light mode showing that 15% of 200 is 30">
  <img src="docs/images/calculator-dark.png" width="300" alt="Dark mode showing that 2 raised to the tenth power is 1024">
</p>

## Quick start with Docker

Start Docker with Linux containers and BuildKit enabled. The first build needs network access to download the build images and npm dependencies. Run these commands from the repository root.

```sh
docker build -t fullstack-calculator .
docker run --rm -p 8080:8080 fullstack-calculator
```

- Open [http://localhost:8080](http://localhost:8080) and type `200%15=` to get `30`.
- Check [http://localhost:8080/api/health](http://localhost:8080/api/health) for `{"status":"ok"}`.
- Press **Ctrl+C** to stop the container. Docker removes the container and keeps the image.

If port 8080 is busy, run `docker run --rm -p 8081:8080 fullstack-calculator` and use port 8081 for both URLs.

The three-stage [Dockerfile](Dockerfile) builds the frontend with Node.js, compiles a standalone Go executable and copies both outputs into a `scratch` image. Go runs as a non-root user and serves the static files and API on the same port. Rebuild the image after source changes.

## Features

- Enter a number, choose an operator, enter the second number and press `=`. For percentages, enter the amount first. After a result, an operator reuses it and a digit starts a new calculation.
- Press `√` to take the square root immediately. It also works on a second operand, so `10 + 81 √ =` gives `19`.
- Use `±` to change the sign and Backspace to edit. After an error, correct the input and retry. **C** or Escape clears the calculator and cancels any pending request.
- Type digits, `.`, `+`, `-`, `*`, `/`, `^` or `%`. Enter or `=` evaluates the operation. Tab and Shift+Tab move focus. Enter or Space activates a focused button.
- The theme follows the system preference on first use. Switch between light and dark modes without losing the current calculation.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, CSS, Vite |
| Backend | Go 1.27, `net/http`, `encoding/json`, `math` |
| Tests | Go `testing` and `httptest`, Vitest, React Testing Library, jsdom |

## Project structure

```text
backend/                 Go server and routing
  internal/api/          HTTP handlers and request validation
  internal/calculator/   Arithmetic and domain errors
frontend/                Vite project and build configuration
  src/                   React components, hooks, API client and types
docs/                    Supporting documentation
  images/                Application screenshots
Dockerfile               Production build and runtime
README.md                Setup, usage and API reference
COVERAGE.md              Measurements and reproduction steps
PROMPTS.md               AI assistance and original prompts
```

## Local development

Use Go 1.27 and Node.js 22.13 or later in the 22.x series. Stop the Docker container if it occupies port 8080. Start each terminal at the repository root.

**Terminal 1** runs the API on `127.0.0.1:8080`.

```sh
cd backend
go run .
```

**Terminal 2** installs the locked dependencies and starts Vite.

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite forwards `/api` requests to Go. The [direct health check](http://127.0.0.1:8080/api/health) and [proxied health check](http://localhost:5173/api/health) should return the same JSON.

## API reference

### GET /api/health

Returns HTTP 200 with `{"status":"ok"}`. A `HEAD` request returns the headers only.

### POST /api/calculate

Send one JSON object with `Content-Type: application/json`. The body limit is 4 KiB (4096 bytes), including whitespace. Field names and operation names are case-sensitive.

Every request requires `operation` and a numeric `a`. Binary operations also require a numeric `b`. For `sqrt`, omit `b` entirely, even if its value would be `null` or `0`. Zero is a valid operand. The API rejects quoted numbers, null operands and extra fields.

| Operation | Calculation | JSON request | HTTP 200 response |
| --- | --- | --- | --- |
| `add` | a + b | `{"operation":"add","a":10,"b":5}` | `{"result":15}` |
| `subtract` | a − b | `{"operation":"subtract","a":0,"b":5}` | `{"result":-5}` |
| `multiply` | a × b | `{"operation":"multiply","a":-1.5,"b":2.5}` | `{"result":-3.75}` |
| `divide` | a ÷ b | `{"operation":"divide","a":10,"b":4}` | `{"result":2.5}` |
| `power` | a raised to b | `{"operation":"power","a":2,"b":10}` | `{"result":1024}` |
| `sqrt` | √a | `{"operation":"sqrt","a":81}` | `{"result":9}` |
| `percentage` | a × (b / 100) | `{"operation":"percentage","a":200,"b":15}` | `{"result":30}` |

- **Percentage** treats `b` as the rate. Rates can be negative, fractional or greater than 100.
- **Square root** returns the non-negative real root. Negative inputs return HTTP 422.
- **Power** follows Go's `math.Pow` convention of 0⁰ = 1. The API returns HTTP 422 for a negative base with a fractional exponent or zero with a negative exponent.

### Examples with curl

Run these commands in a POSIX shell. The first calculation returns HTTP 200 with `{"result":30}`. The second returns HTTP 422 with `{"error":"Division by zero is not allowed"}`.

```sh
curl -i http://localhost:8080/api/health

curl -i -H 'Content-Type: application/json' \
  -d '{"operation":"percentage","a":200,"b":15}' \
  http://localhost:8080/api/calculate

curl -i -H 'Content-Type: application/json' \
  -d '{"operation":"divide","a":10,"b":0}' \
  http://localhost:8080/api/calculate
```

<details>
<summary>PowerShell equivalent for the percentage example</summary>

```powershell
$uri = 'http://localhost:8080/api/calculate'
$body = '{"operation":"percentage","a":200,"b":15}'
Invoke-RestMethod -Method Post -Uri $uri -ContentType 'application/json' -Body $body
```

</details>

### Errors

API errors use a JSON object with a single `error` string.

| HTTP status | Cause |
| --- | --- |
| 400 | Invalid JSON, unsupported operation, invalid fields or an operand outside the `float64` range |
| 404 | Unknown API path |
| 405 | Unsupported method. The `Allow` header lists the accepted methods. |
| 413 | Request body exceeds 4096 bytes |
| 415 | Missing or invalid `Content-Type`, or a media type other than `application/json` |
| 422 | Division by zero, invalid square root or power, or a non-finite result |
| 500 | Unexpected calculation error |

## Testing and coverage

| Suite | Statement coverage | Run from the indicated directory |
| --- | ---: | --- |
| Frontend (51 tests) | 95.45% | `frontend/` · `npm test` |
| Backend (all packages) | 92.5% | `backend/` · `go test ./...` |
| Calculator logic | 100% | `backend/` · `go test ./internal/calculator` |

Run `npm ci` in `frontend/` before the first test run. For additional checks, run `npm run lint` and `npm run build` in `frontend/`, then `go vet ./...` and `go build ./...` in `backend/`.

See the [coverage report](COVERAGE.md) for the full breakdown and [reproduction steps](COVERAGE.md#reproduce-the-results) for both HTML reports.

## Design decisions

- **HTTP and arithmetic.** Go's standard library handles routing and JSON. A single calculation endpoint centralizes validation and error responses. The calculator package has no HTTP dependencies.
- **Client state.** `useCalculator` keeps editable text such as `12.` in local React state. `useTheme` manages the theme separately. A TypeScript discriminated union uses `operation` to require `b` for binary requests and exclude it for square roots.
- **Cancellation.** The client allows one calculation at a time. Clearing the calculator aborts the request with `AbortController` and prevents late responses from replacing new input.
- **Precision.** Go returns the `float64` result. The display shows up to 12 significant digits. Subsequent operations reuse the original numeric result, which the expression line shows in full.
- **Testing.** Go tests cover arithmetic and HTTP behavior separately. React tests exercise user interactions with mocked requests. Browser checks verify the full path from the keypad to Go.

## Known limitations

- The calculator evaluates one operation at a time and does not parse arbitrary expressions.
- Binary floating-point arithmetic can produce small rounding differences. For example, `0.1 + 0.2` returns `0.30000000000000004` and displays `0.3`. Use a decimal accounting tool when exact currency rounding is required.
- A manual theme selection persists across reloads only when the browser allows `localStorage`.

## AI assistance

ChatGPT assisted with requirements analysis, technical planning, development instructions and review of results. OpenAI Codex assisted with implementation, debugging, testing and documentation.

[PROMPTS.md](PROMPTS.md) documents the development prompts and their context.
