# Coverage report

## Backend and frontend

The Go suite includes 27 arithmetic cases and HTTP tests for both routes. The handler tests use `net/http/httptest` to check response bodies, status codes, headers, request validation, the 4096-byte limit and domain errors. A separate test checks that unexpected errors produce a generic HTTP 500 message.

Vitest and React Testing Library exercise the keypad, keyboard, display, precision, cancellation and recovery from failed requests. Fetch mocks check the HTTP contract without starting Go.

| Application | Metric | Covered | Total | Coverage |
| --- | --- | ---: | ---: | ---: |
| Go overall | Statements | 75 | 79 | 94.9% |
| Go · `internal/api` | Statements | 56 | 57 | 98.2% |
| Go · `internal/calculator` | Statements | 15 | 15 | 100% |
| Go · `main` package | Statements | 4 | 7 | 57.1% |
| React | Statements | 109 | 115 | 94.78% |
| React | Branches | 114 | 127 | 89.76% |
| React | Functions | 19 | 19 | 100% |
| React | Lines | 94 | 98 | 95.91% |

The Go total includes all three packages. The four uncovered statements start the server in `main()` and log a failed response write in `writeJSON`. Both application entry points are included in the totals.

## Live HTTP checks

Chrome tests through Vite verified real POST requests for the four operations, negative operands, decimal precision, result reuse, division by zero and retry after starting an unavailable backend.

The same 13 scenarios passed against Go on port 8080 and through Vite on port 5173. They covered health, the four operations, division by zero, overflow, a null operand, multiple objects, an unsupported method, an incorrect media type and requests of 4096 and 4097 bytes. These checks ran separately from the unit coverage measurement.

## Reproduce the results

Run each block from the repository root in a separate terminal. The measured tool versions were Go 1.27.5, Node.js 22.16.0, npm 10.9.2 and Vitest 5.1.2.

### Backend

```sh
cd backend
go test '-coverprofile=coverage.out' ./...
go tool cover '-func=coverage.out'
go tool cover '-html=coverage.out' -o coverage.html
```

Open `backend/coverage.html` to inspect statement coverage.

### Frontend

```sh
cd frontend
npm ci
npm run coverage
```

Open `frontend/coverage/index.html` for the V8 report. The report includes application TypeScript and TSX files under `src` and excludes tests, test setup and type declarations. Git ignores the generated reports for both applications.
