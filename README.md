# Fullstack Calculator

The Go API performs addition, subtraction, multiplication and division. The responsive React and TypeScript interface is ready for visual review. The keypad is a preview. Input handling and API integration are pending, so the display stays at zero. You can use the API directly or through the Vite development proxy.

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

Open [the frontend](http://localhost:5173/) to review the display and keypad. The preview runs independently of Go. Use Tab to check focus order and Shift+Tab to move backward.

With the backend running, Vite forwards requests under `/api` to Go. Both the [direct health check](http://127.0.0.1:8080/api/health) and the [proxied health check](http://localhost:5173/api/health) should return HTTP 200 and `{"status":"ok"}`.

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

## Verification

| Directory | Tests | Additional checks |
| --- | --- | --- |
| `backend` | `go test ./...` | `go vet ./...`, `go build .` |
| `frontend` | `npm test` | `npm run lint`, `npm run build` |

Tests cover 94.9% of backend statements, including 100% of the calculator package and 98.2% of the API package. The frontend tests check rendering, key labels, tab order and presentation states. The [coverage report](COVERAGE.md) includes the initial frontend baseline from before the UI was built.

## AI assistance

I used ChatGPT for requirements analysis and OpenAI Codex for planning, setup, implementation, testing and documentation. The [prompt log](PROMPTS.md) records the available prompts in their original language.
