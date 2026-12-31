# Coverage report

## Backend and frontend

The Go suite includes 49 arithmetic cases and HTTP tests for both routes. Arithmetic tests cover all seven operations, including 0⁰, fractional and negative exponents, negative radicands, percentage rates outside 0–100 and overflow. The handler tests use `net/http/httptest` to check JSON, status codes, headers, unary and binary operand requirements, the 4096-byte limit and domain errors. A separate test checks that unexpected errors produce a generic HTTP 500 message.

The 44 frontend tests use Vitest and React Testing Library to exercise the keypad, keyboard, display, precision, cancellation and recovery from failed requests. They check immediate roots, reuse of unrounded results, percentage order and changes of theme during a calculation. Fetch mocks verify both request shapes without starting Go.

| Application | Metric | Covered | Total | Coverage |
| --- | --- | ---: | ---: | ---: |
| Go overall | Statements | 94 | 98 | 95.9% |
| Go · `internal/api` | Statements | 64 | 65 | 98.5% |
| Go · `internal/calculator` | Statements | 26 | 26 | 100% |
| Go · `main` package | Statements | 4 | 7 | 57.1% |
| React | Statements | 141 | 149 | 94.63% |
| React | Branches | 158 | 173 | 91.32% |
| React | Functions | 26 | 26 | 100% |
| React | Lines | 123 | 127 | 96.85% |

The Go total includes all three packages. The four uncovered statements start the server in `main()` and log a failed response write in `writeJSON`. Both application entry points are included in the totals.

## Live HTTP checks

Playwright drove Chrome through Vite and verified real POST requests to Go for all seven operations. Checks included taking the root of a second operand, reusing the original value of √2 as a power base, recovering from domain errors, navigating the advanced keys by keyboard and restoring the theme after reload.

Both themes passed checks at 320 × 568, 375 × 667, 390 × 844, 768 × 1024, 1366 × 768 and 1920 × 1080. Checks covered long results, error messages, control sizes, overlap and overflow. Mobile devices were emulated. Chrome reported no unexpected console errors.

The same 30 calculation requests passed against Go on port 8080 and through Vite on port 5173. These included valid calculations, missing operands, unexpected second operands, domain errors and overflow. Live checks ran separately from unit coverage.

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
