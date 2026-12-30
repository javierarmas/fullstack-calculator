# Coverage report

## Arithmetic and project setup

The Go suite covers 27 arithmetic cases and the health endpoint. The calculator tests exercise all four operations, decimal precision, signed zero, unsupported operations, non-finite inputs and overflow. The HTTP test exercises the health handler in memory. The frontend figures come from the initial React placeholder test, which checks the accessible heading in jsdom.

| Application | Metric | Covered | Total | Coverage |
| --- | --- | ---: | ---: | ---: |
| Go overall | Statements | 20 | 23 | 87.0% |
| Go · `internal/calculator` | Statements | 15 | 15 | 100% |
| Go · `main` package | Statements | 5 | 8 | 62.5% |
| React | Statements | 1 | 3 | 33.33% |
| React | Lines | 1 | 3 | 33.33% |
| React | Functions | 1 | 1 | 100% |
| React | Branches | 0 | 0 | N/A |

The Go total includes both packages. The three uncovered statements start the server in `main()`. Vitest displays 100% for zero branches, which is marked N/A above. Both application entry points are included in the totals.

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
