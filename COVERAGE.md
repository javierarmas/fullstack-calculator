# Coverage report

## Backend and frontend

The Go suite includes 27 arithmetic cases and HTTP tests for both routes. The handler tests use `net/http/httptest` to check response bodies, status codes, headers, request validation, the 4096-byte limit and domain errors. A separate test checks that unexpected errors produce a generic HTTP 500 message.

The 36 frontend tests use Vitest and React Testing Library to exercise the keypad, keyboard, display, precision, cancellation and recovery from failed requests. They also check system theme detection, saved preferences, unavailable storage and switching themes during a calculation. Fetch mocks check the HTTP contract without starting Go.

| Application | Metric | Covered | Total | Coverage |
| --- | --- | ---: | ---: | ---: |
| Go overall | Statements | 75 | 79 | 94.9% |
| Go · `internal/api` | Statements | 56 | 57 | 98.2% |
| Go · `internal/calculator` | Statements | 15 | 15 | 100% |
| Go · `main` package | Statements | 4 | 7 | 57.1% |
| React | Statements | 132 | 138 | 95.65% |
| React | Branches | 130 | 143 | 90.9% |
| React | Functions | 26 | 26 | 100% |
| React | Lines | 114 | 118 | 96.61% |

The Go total includes all three packages. The four uncovered statements start the server in `main()` and log a failed response write in `writeJSON`. Both application entry points are included in the totals.

## Live HTTP checks

Playwright drove Chrome through Vite and verified real POST requests to Go for all four operations, negative operands, decimal precision, result reuse and division by zero. With Go stopped, the proxy returned HTTP 502. After Go started, pressing Enter retried the same calculation successfully without a page reload. Delaying a request confirmed that repeated equals presses sent only one POST.

Browser checks covered both themes at viewport widths from 320 to 1920 pixels, including emulated mobile layouts. They verified long results, loading and error messages, reduced motion, theme persistence after reload and switching themes without losing the current input or shifting the layout.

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
