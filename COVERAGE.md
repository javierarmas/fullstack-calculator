# Coverage report

## Project setup baseline

These results cover the initial health endpoint and React placeholder. The backend test exercises the HTTP handler in memory. The frontend test renders the application in jsdom and checks the accessible heading. Neither test runs the application entry point. Calculator features are pending.

| Application | Metric | Covered | Total | Coverage |
| --- | --- | ---: | ---: | ---: |
| Go | Statements | 5 | 8 | 62.5% |
| React | Statements | 1 | 3 | 33.33% |
| React | Lines | 1 | 3 | 33.33% |
| React | Functions | 1 | 1 | 100% |
| React | Branches | 0 | 0 | N/A |

Vitest displays 100% for zero branches. There are no branches to exercise yet. Go reports statement coverage. Both entry points are included in the totals.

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
