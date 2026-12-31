# Coverage report

## Backend and frontend

The Go suite includes 49 arithmetic cases and HTTP tests for both routes. Arithmetic tests cover all seven operations, including 0⁰, fractional and negative exponents, negative radicands, percentage rates outside 0–100 and overflow. The handler tests use `net/http/httptest` to check JSON, status codes, headers, unary and binary operand requirements, the 4096-byte limit and domain errors. A separate test checks that unexpected errors produce a generic HTTP 500 message.

The 51 frontend tests use Vitest and React Testing Library to exercise the keypad, keyboard, display, precision, cancellation and recovery from failed requests. They check recovery from a failed square root with a pending operation, sign changes while editing zero, reuse of unrounded results, percentage order and keyboard input after switching themes. Fetch mocks verify both request shapes without starting Go.

| Application | Metric | Covered | Total | Coverage |
| --- | --- | ---: | ---: | ---: |
| Go overall | Statements | 98 | 106 | 92.5% |
| Go · `internal/api` | Statements | 64 | 66 | 97.0% |
| Go · `internal/calculator` | Statements | 26 | 26 | 100% |
| Go · `main` package | Statements | 8 | 14 | 57.1% |
| React | Statements | 147 | 154 | 95.45% |
| React | Branches | 167 | 180 | 92.77% |
| React | Functions | 25 | 25 | 100% |
| React | Lines | 127 | 131 | 96.94% |

The Go total includes all three packages. Router tests cover serving HTML, CSS, JavaScript and SVG files and returning JSON 404 errors under `/api`. The default per-package measurement counts six startup statements in `main()`, one response-write error log and one statement in `api.NotFound` as uncovered. The router tests exercise `api.NotFound` from a different package, so that call does not contribute to the API package's coverage. Both application entry points are included in the totals.

## Live HTTP checks

Playwright drove Chrome through Vite and verified real POST requests to Go for all seven operations. Checks included taking the root of a second operand, reusing the original value of √2 as a power base, recovering from domain errors, navigating the advanced keys by keyboard and restoring the theme after reload.

Both themes passed checks at 320 × 568, 375 × 667, 390 × 844, 768 × 1024, 1366 × 768 and 1920 × 1080. Checks covered long results, error messages, control sizes, overlap and overflow. Mobile devices were emulated. Chrome reported no unexpected console errors.

The same 30 calculation requests passed against the local Go server, through Vite and against Docker. These included valid calculations, missing operands, unexpected second operands, domain errors and overflow. Live checks ran separately from unit coverage.

## Docker verification

The [Docker commands](README.md#quick-start-with-docker) built and started the application on Linux amd64. A second build reused the dependency and compilation layers. With both development processes stopped, the container served the HTML page, CSS, JavaScript, SVG and health endpoint. Unknown API paths returned JSON with HTTP 404, malformed JSON returned HTTP 400 and GET on the calculation endpoint returned HTTP 405. Docker reported one process running as UID/GID 65532 with no host mounts.

Chrome and Playwright exercised all seven operations from the container, including division by zero, a negative square root, overflow, error recovery, result reuse, keyboard navigation and theme persistence. Both themes worked without unexpected console errors.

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
