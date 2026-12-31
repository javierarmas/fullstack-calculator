FROM node:22.16.0-bookworm-slim AS frontend
WORKDIR /frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM golang:1.27.5-alpine AS backend
WORKDIR /backend
COPY backend/ ./
RUN --mount=type=cache,target=/root/.cache/go-build \
    CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /calculator .

FROM scratch
COPY --from=backend /calculator /calculator
COPY --from=frontend /frontend/dist/ /public/
USER 65532:65532
EXPOSE 8080
ENTRYPOINT ["/calculator"]
CMD ["-addr=:8080", "-static=/public"]
