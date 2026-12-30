package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestHealth(t *testing.T) {
	req := httptest.NewRequest(http.MethodGet, "/api/health", nil)
	rec := httptest.NewRecorder()
	routes().ServeHTTP(rec, req)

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
	routes().ServeHTTP(rec, req)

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
