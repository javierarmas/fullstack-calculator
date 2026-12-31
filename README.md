# Fullstack Calculator

This responsive calculator uses React and TypeScript for input. A Go REST API performs addition, subtraction, multiplication, division, exponentiation, square roots and percentages. Each completed operation sends one request to the backend.

## Run with Docker

Use a running Docker Engine with Linux containers and BuildKit, such as Docker Desktop. The first build needs network access to download the official build images and npm dependencies. Only Docker and a free host port 8080 are required locally.

From the repository root, run

```sh
docker build -t fullstack-calculator .
docker run --rm -p 8080:8080 fullstack-calculator
```

Open [the calculator](http://localhost:8080/) and try `10 + 5 =`. The [health endpoint](http://localhost:8080/api/health) should return `{"status":"ok"}`. Press Ctrl+C in the terminal running the container to stop it. Docker removes the stopped container and keeps the image for reuse.

The first stage installs locked dependencies with `npm ci` and builds the React frontend with Vite. The second compiles a standalone Go executable with CGO disabled. The final stage starts from `scratch` and contains only the executable and the built frontend. Go runs as UID/GID 65532 and serves both the UI and `/api` on port 8080. The browser uses relative URLs on the same origin.

Rebuild the image after changing the source. For live frontend updates during development, use the two local processes below. Stop the container first to free port 8080.

## Run locally without Docker

Use Go 1.27 and Node.js 22.13 or newer in the Node 22 release line. The setup was tested with Go 1.27.5, Node.js 22.16.0 and npm 10.9.2.

Start the backend from the repository root. The server uses only the Go standard library.

```sh
cd backend
go run .
```

To use the frontend or proxy, start Vite from the repository root in another terminal.

```sh
cd frontend
npm ci
npm run dev
```

Open [the calculator](http://localhost:5173/). Enter `10 + 5` and press Enter. The display should show `15`.

With the backend running, Vite forwards requests under `/api` to Go. Both the [direct health check](http://127.0.0.1:8080/api/health) and the [proxied health check](http://localhost:5173/api/health) should return HTTP 200 and `{"status":"ok"}`.

## Using the calculator

- For binary operations, enter a number, choose an operator, enter the second number and press `=`. Selecting another operator before entering the second number replaces the previous operator.
- Enter `2 xʸ 3 =` for 8. For percentages, enter the amount first. For example, `200 % 15 =` means 15% of 200 and returns 30.
- Press `√` to take the square root of the displayed number immediately. It also works on a previous result or a second operand. For example, `10 + 81 √ =` takes the root of 81 first, then adds 9 to 10. The root button stays disabled while waiting for the second operand.
- Use `±` to change the sign. Backspace removes the last character. After a result, an operator reuses it and a digit starts a new calculation.
- Use the keyboard digits, decimal point, `+`, `-`, `*`, `/`, `^` for powers and `%` for percentages. Enter or `=` submits a binary operation. Tab and Shift+Tab move focus. Space activates a focused button, including `√`.
- The `C` button or Escape resets the calculator and cancels any pending request. After an error, correct the input and press `=` for a binary operation or `√` for a square root.
- Use the sun or moon button to switch themes without losing the current calculation. You can also Tab to the button and press Enter or Space. The initial theme follows the system setting unless you have saved a preference. If browser storage is unavailable, the selection lasts until you reload the page.

## API

### GET /api/health

Returns `{"status":"ok"}` with HTTP 200 while the server is running.

### POST /api/calculate

Send a single JSON object of at most 4 KiB (4096 bytes, including whitespace). Set `Content-Type` to `application/json`. Valid media type parameters such as `charset=utf-8` are accepted.

Field names and operations are case-sensitive. Every request requires `operation` and a numeric `a`. The six binary operations also require a numeric `b`. For `sqrt`, omit `b` entirely. Supplying it even as `null` or `0` returns HTTP 400. Zero is a valid operand. Missing required fields, nulls, quoted numbers, extra fields and additional JSON values are rejected.

| Operation | Calculation | Example operands | Result |
| --- | --- | --- | ---: |
| `add` | a + b | 10, 5 | 15 |
| `subtract` | a − b | 0, 5 | -5 |
| `multiply` | a × b | -1.5, 2.5 | -3.75 |
| `divide` | a ÷ b | 10, 4 | 2.5 |
| `power` | a raised to b | 2, 3 | 8 |
| `sqrt` | √a | 81 | 9 |
| `percentage` | a × (b / 100) | 200, 15 | 30 |

#### Advanced operation examples

| JSON request | HTTP 200 response |
| --- | --- |
| `{"operation":"power","a":2,"b":3}` | `{"result":8}` |
| `{"operation":"sqrt","a":81}` | `{"result":9}` |
| `{"operation":"percentage","a":200,"b":15}` | `{"result":30}` |

- Powers follow Go's `math.Pow` convention that 0⁰ = 1. Negative bases require integer exponents. Raising zero to a negative exponent returns HTTP 422.
- Square roots use `math.Sqrt` and return the non-negative real root. Negative inputs return HTTP 422.
- Percentages accept zero, negative, fractional and above-100 rates. For example, a rate of 150 returns 1.5 times the amount. The API divides the rate by 100 before multiplying to avoid unnecessary intermediate overflow.

#### Successful request with curl

```sh
curl -i -H 'Content-Type: application/json' \
  -d '{"operation":"add","a":10,"b":5}' \
  http://127.0.0.1:8080/api/calculate
```

HTTP 200 OK

```json
{"result":15}
```

The equivalent PowerShell request works with Windows PowerShell 5.1.

```powershell
$uri = 'http://127.0.0.1:8080/api/calculate'
$body = @{ operation = 'add'; a = 10; b = 5 } | ConvertTo-Json -Compress
Invoke-RestMethod -Method Post -Uri $uri -ContentType 'application/json; charset=utf-8' -Body $body
```

#### Division by zero

```sh
curl -i -H 'Content-Type: application/json' \
  -d '{"operation":"divide","a":10,"b":0}' \
  http://127.0.0.1:8080/api/calculate
```

HTTP 422 Unprocessable Content

```json
{"error":"Division by zero is not allowed"}
```

### Calculation errors

The endpoint returns an `application/json` object with one `error` string on failure.

| HTTP status | Cause | Example message |
| --- | --- | --- |
| 400 | Empty or malformed JSON, invalid fields or unsupported operation | `Operand 'b' is required` |
| 405 | Method other than POST. The response includes `Allow: POST`. | `Method not allowed` |
| 413 | Request body exceeds 4096 bytes | `Request body too large` |
| 415 | Missing, invalid or unsupported media type | `Content-Type must be application/json` |
| 422 | Division by zero, invalid real power or square root, or non-finite result | `Square root requires a non-negative number` |
| 500 | Unexpected calculation failure | `Internal server error` |

## Design and precision

- `backend/main.go` defaults to an API-only server on `127.0.0.1:8080`. Vite proxies `/api` in development. Docker passes `-addr=:8080 -static=/public` so Go accepts container traffic and serves production files with `http.FileServer`. Unknown API paths return a JSON 404 in both modes.
- `internal/api` limits the body before decoding it, checks exact field names and maps domain errors to HTTP responses. Pointer fields distinguish a missing or null operand from zero.
- `internal/calculator` keeps the unary `SquareRoot` function separate from binary arithmetic. Both use finite `float64` inputs and have no HTTP dependencies. The TypeScript request type uses the operation name to distinguish the two shapes.
- The three advanced keys share the existing keypad and keyboard logic. A 12-column grid fits three advanced keys or four regular keys per row. Short screens use more compact spacing and keep 44-pixel minimum button heights.
- The API preserves floating-point results without rounding for display. For example, adding 0.1 and 0.2 can yield 0.30000000000000004. A number outside the input range, such as `1e309`, fails decoding with HTTP 400. Arithmetic overflow from valid operands returns HTTP 422.
- In `frontend/src`, the components render the interface, `useCalculator` manages local state and `calculatorApi` sends JSON using Fetch. The hook keeps editable text such as `12.` intact. It displays up to 12 significant digits and reuses the full numeric result for the next calculation.
- Only one request can run at a time. An abort signal prevents a late response from replacing newer input after a reset.
- `useTheme` keeps the visual preference separate from calculator state and saves manual selections in `localStorage` under `calculator-theme`. CSS custom properties define each palette and respect reduced motion.

## Verification

| Directory | Tests | Additional checks |
| --- | --- | --- |
| `backend` | `go test ./...` | `go vet ./...`, `go build ./...` |
| `frontend` | `npm test`, `npm run coverage` | `npm run lint`, `npm run build` |

Statement coverage is 92.5% for Go and 94.63% for the frontend. See the [coverage report](COVERAGE.md) for the full metrics and reproduction commands.

## AI assistance

I used ChatGPT for requirements analysis and OpenAI Codex for planning, setup, implementation, testing and documentation. The [prompt log](PROMPTS.md) records the available prompts in their original language.
