package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestHealth(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/api/health", nil)
	rec := httptest.NewRecorder()
	routes("").ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("expected HTTP 200, got %d", rec.Code)
	}
	if got := rec.Header().Get("Content-Type"); got != "application/json" {
		t.Errorf("expected application/json, got %q", got)
	}
	var body struct {
		Status string `json:"status"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &body); err != nil {
		t.Fatal(err)
	}
	if body.Status != "ok" {
		t.Errorf("expected status ok, got %q", body.Status)
	}
}

func TestCalculateRoute(t *testing.T) {
	body := strings.NewReader(`{"operation":"add","a":10,"b":5}`)
	req := httptest.NewRequest(http.MethodPost, "/api/calculate", body)
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	routes("").ServeHTTP(rec, req)

	var response struct {
		Result float64 `json:"result"`
	}
	if err := json.Unmarshal(rec.Body.Bytes(), &response); err != nil {
		t.Fatal(err)
	}
	if rec.Code != http.StatusOK || response.Result != 15 {
		t.Fatalf("unexpected calculation response: %d %s", rec.Code, rec.Body)
	}
}

func TestStaticFrontend(t *testing.T) {
	dir := t.TempDir()
	if err := os.Mkdir(filepath.Join(dir, "assets"), 0755); err != nil {
		t.Fatal(err)
	}
	handler := routes(dir)
	for _, tt := range []struct {
		path, file, body, mediaType string
	}{
		{"/", "index.html", "<h1>Calculator</h1>", "text/html"},
		{"/assets/app.css", "assets/app.css", "body {}", "text/css"},
		{"/assets/app.js", "assets/app.js", "console.log(1)", "javascript"},
		{"/assets/icon.svg", "assets/icon.svg", "<svg/>", "image/svg+xml"},
	} {
		t.Run(tt.path, func(t *testing.T) {
			if err := os.WriteFile(filepath.Join(dir, tt.file), []byte(tt.body), 0644); err != nil {
				t.Fatal(err)
			}
			rec := httptest.NewRecorder()
			handler.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, tt.path, nil))
			if rec.Code != http.StatusOK || rec.Body.String() != tt.body {
				t.Fatalf("unexpected response: %d %s", rec.Code, rec.Body)
			}
			if got := rec.Header().Get("Content-Type"); !strings.Contains(got, tt.mediaType) {
				t.Errorf("unexpected content type %q", got)
			}
		})
	}
}

func TestUnknownAPIPathsReturnJSON(t *testing.T) {
	handler := routes(t.TempDir())
	for _, path := range []string{"/api", "/api/", "/api/unknown", "/api/calculate/extra"} {
		t.Run(path, func(t *testing.T) {
			rec := httptest.NewRecorder()
			handler.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, path, nil))
			if rec.Code != http.StatusNotFound || rec.Header().Get("Content-Type") != "application/json" {
				t.Fatalf("expected a JSON 404, got %d %s", rec.Code, rec.Body)
			}
			var body struct {
				Error string `json:"error"`
			}
			if err := json.Unmarshal(rec.Body.Bytes(), &body); err != nil || body.Error != "API endpoint not found" {
				t.Errorf("unexpected API error: %s", rec.Body)
			}
		})
	}
}
