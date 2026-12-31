# Fullstack Calculator

This responsive calculator uses React and TypeScript for input and a Go REST API for addition, subtraction, multiplication and division. Each completed operation sends one request to the backend.

## Run locally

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

- Enter a number, choose an operator, enter the second number and press `=`. Select another operator before the second number to replace the current operator. Finish the current calculation before starting another.
- Use `±` to change the sign. Backspace removes the last character. After a result, an operator reuses it and a digit starts a new calculation.
- Use the keyboard digits, decimal point, `+`, `-`, `*`, `/`, Enter or `=`. Tab and Shift+Tab move focus. Space activates a focused button.
- Clear (`C` or Escape) resets the calculator and cancels any pending request. After an error, enter a replacement second operand or press `=` to retry.
- Use the sun or moon button to switch themes without losing the current calculation. You can also Tab to the button and press Enter or Space. The initial theme follows the system setting unless you have saved a preference. If browser storage is unavailable, the selection lasts until you reload the page.

## API

### GET /api/health

Returns `{"status":"ok"}` with HTTP 200 while the server is running.

### POST /api/calculate

Send a single JSON object of at most 4 KiB (4096 bytes, including whitespace). Set `Content-Type` to `application/json`. Valid media type parameters such as `charset=utf-8` are accepted.

Use exactly the fields `operation`, `a` and `b` with the casing shown. Both operands must be JSON numbers. Zero is valid. Missing fields, nulls, quoted numbers, extra fields and additional JSON values are rejected.

| Operation | Calculation | Example input (a, b) | Result |
| --- | --- | --- | ---: |
| `add` | a + b | 10, 5 | 15 |
| `subtract` | a − b | 0, 5 | -5 |
| `multiply` | a × b | -1.5, 2.5 | -3.75 |
| `divide` | a ÷ b | 10, 4 | 2.5 |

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
| 422 | Division by zero or a non-finite arithmetic result | `Result is not a finite number` |
| 500 | Unexpected calculation failure | `Internal server error` |

## Design and precision

- `backend/main.go` registers the routes and starts the server on the local loopback interface.
- `internal/api` limits the body before decoding it, checks exact field names and maps domain errors to HTTP responses. Pointer fields distinguish a missing or null operand from zero.
- `internal/calculator` accepts a case-sensitive operation name and two finite `float64` values. It has no HTTP dependencies. A single endpoint keeps the request and response format consistent across operations.
- The API preserves floating-point results without rounding for display. For example, adding 0.1 and 0.2 can yield 0.30000000000000004. A number outside the input range, such as `1e309`, fails decoding with HTTP 400. Arithmetic overflow from valid operands returns HTTP 422.
- In `frontend/src`, the components render the interface, `useCalculator` manages local state and `calculatorApi` sends JSON using Fetch. The hook keeps editable text such as `12.` intact. It displays up to 12 significant digits and reuses the full numeric result for the next calculation.
- Only one request can run at a time. An abort signal prevents a late response from replacing newer input after a reset.
- `useTheme` keeps the visual preference separate from calculator state and saves manual selections in `localStorage` under `calculator-theme`. CSS custom properties define each palette and respect reduced motion.

## Verification

| Directory | Tests | Additional checks |
| --- | --- | --- |
| `backend` | `go test ./...` | `go vet ./...`, `go build .` |
| `frontend` | `npm test`, `npm run coverage` | `npm run lint`, `npm run build` |

Statement coverage is 94.9% for Go and 95.65% for the frontend. See the [coverage report](COVERAGE.md) for the full metrics and reproduction commands.

## AI assistance

I used ChatGPT for requirements analysis and OpenAI Codex for planning, setup, implementation, testing and documentation. The [prompt log](PROMPTS.md) records the available prompts in their original language.
