package api

import (
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"
	"testing/iotest"

	"github.com/javierarmas/fullstack-calculator/backend/internal/calculator"
)

const validBody = `{"operation":"add","a":10,"b":5}`

func TestCalculate(t *testing.T) {
	tests := []struct {
		name string
		body string
		want float64
	}{
		{"add", validBody, 15},
		{"subtract from zero", `{"operation":"subtract","a":0,"b":5}`, -5},
		{"multiply decimals", `{"operation":"multiply","a":-1.5,"b":2.5}`, -3.75},
		{"divide", `{"operation":"divide","a":10,"b":4}`, 2.5},
		{"power", `{"operation":"power","a":2,"b":3}`, 8},
		{"zero to zero", `{"operation":"power","a":0,"b":0}`, 1},
		{"square root", `{"operation":"sqrt","a":81}`, 9},
		{"square root of zero", `{"operation":"sqrt","a":0}`, 0},
		{"percentage", `{"operation":"percentage","a":200,"b":15}`, 30},
		{"zero result", `{"operation":"multiply","a":3,"b":0}`, 0},
		{"zero dividend", `{"operation":"divide","a":0,"b":-5}`, 0},
		{"exactly 4 KiB", validBody + strings.Repeat(" ", 4096-len(validBody)), 15},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			rec := calculateRequestForTest(http.MethodPost, "application/json; charset=utf-8", tt.body)
			checkJSON(t, rec, http.StatusOK, map[string]any{"result": tt.want})
		})
	}
}

func TestInvalidCalculation(t *testing.T) {
	tests := []struct {
		name    string
		body    string
		status  int
		message string
	}{
		{"empty", "", 400, "Invalid JSON payload"},
		{"whitespace", "  \n", 400, "Invalid JSON payload"},
		{"invalid JSON", `{"operation":`, 400, "Invalid JSON payload"},
		{"multiple objects", validBody + validBody, 400, "Invalid JSON payload"},
		{"trailing value", validBody + " null", 400, "Invalid JSON payload"},
		{"array", "[]", 400, "Invalid JSON payload"},
		{"null object", "null", 400, "Invalid JSON payload"},
		{"missing operation", `{"a":1,"b":2}`, 400, "Operation is required"},
		{"null operation", `{"operation":null,"a":1,"b":2}`, 400, "Operation is required"},
		{"empty operation", `{"operation":"","a":1,"b":2}`, 400, "Operation is required"},
		{"numeric operation", `{"operation":1,"a":1,"b":2}`, 400, "Operation must be a string"},
		{"unsupported operation", `{"operation":"mod","a":1,"b":2}`, 400, "Unsupported operation"},
		{"missing a", `{"operation":"add","b":2}`, 400, "Operand 'a' is required"},
		{"missing b", `{"operation":"add","a":1}`, 400, "Operand 'b' is required"},
		{"missing exponent", `{"operation":"power","a":2}`, 400, "Operand 'b' is required"},
		{"null percentage", `{"operation":"percentage","a":200,"b":null}`, 400, "Operand 'b' is required"},
		{"missing radicand", `{"operation":"sqrt"}`, 400, "Operand 'a' is required"},
		{"null radicand", `{"operation":"sqrt","a":null}`, 400, "Operand 'a' is required"},
		{"extra zero", `{"operation":"sqrt","a":81,"b":0}`, 400, "Operand 'b' must be omitted for square root"},
		{"extra null", `{"operation":"sqrt","a":81,"b":null}`, 400, "Operand 'b' must be omitted for square root"},
		{"null a", `{"operation":"add","a":null,"b":2}`, 400, "Operand 'a' is required"},
		{"null b", `{"operation":"divide","a":1,"b":null}`, 400, "Operand 'b' is required"},
		{"string operand", `{"operation":"add","a":"1","b":2}`, 400, "Invalid operand type"},
		{"boolean operand", `{"operation":"add","a":1,"b":false}`, 400, "Invalid operand type"},
		{"out of range", `{"operation":"add","a":1e309,"b":1}`, 400, "Invalid operand type"},
		{"unexpected field", `{"operation":"add","a":1,"b":2,"c":3}`, 400, "Unexpected request field"},
		{"wrong field case", `{"operation":"add","A":1,"b":2}`, 400, "Unexpected request field"},
		{"division by zero", `{"operation":"divide","a":10,"b":0}`, 422, "Division by zero is not allowed"},
		{"negative root", `{"operation":"sqrt","a":-1}`, 422, "Square root requires a non-negative number"},
		{"fractional power", `{"operation":"power","a":-4,"b":0.5}`, 422, "Negative bases require an integer exponent"},
		{"negative power of zero", `{"operation":"power","a":0,"b":-1}`, 422, "Zero cannot have a negative exponent"},
		{"power overflow", `{"operation":"power","a":10,"b":309}`, 422, "Result is not a finite number"},
		{"percentage overflow", `{"operation":"percentage","a":1e308,"b":200}`, 422, "Result is not a finite number"},
		{"overflow", `{"operation":"multiply","a":1e308,"b":2}`, 422, "Result is not a finite number"},
		{"4097 bytes", validBody + strings.Repeat(" ", 4097-len(validBody)), 413, "Request body too large"},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			rec := calculateRequestForTest(http.MethodPost, "application/json", tt.body)
			checkJSON(t, rec, tt.status, map[string]any{"error": tt.message})
		})
	}
}

func TestInvalidContentType(t *testing.T) {
	for _, value := range []string{"", "text/plain", "application/json; charset", "application/jsonp"} {
		t.Run(value, func(t *testing.T) {
			rec := calculateRequestForTest(http.MethodPost, value, validBody)
			checkJSON(t, rec, http.StatusUnsupportedMediaType, map[string]any{"error": "Content-Type must be application/json"})
		})
	}
}

func TestMethodNotAllowed(t *testing.T) {
	for _, method := range []string{"GET", "PUT", "DELETE", "PATCH", "OPTIONS"} {
		t.Run(method, func(t *testing.T) {
			rec := calculateRequestForTest(method, "", "")
			checkJSON(t, rec, http.StatusMethodNotAllowed, map[string]any{"error": "Method not allowed"})
			if got := rec.Header().Get("Allow"); got != "POST" {
				t.Errorf("Allow = %q, want POST", got)
			}
		})
	}
}

func TestHealth(t *testing.T) {
	rec := httptest.NewRecorder()
	Health(rec, httptest.NewRequest(http.MethodGet, "/api/health", nil))
	checkJSON(t, rec, http.StatusOK, map[string]any{"status": "ok"})

	rec = httptest.NewRecorder()
	Health(rec, httptest.NewRequest(http.MethodPost, "/api/health", nil))
	checkJSON(t, rec, http.StatusMethodNotAllowed, map[string]any{"error": "Method not allowed"})
	if got := rec.Header().Get("Allow"); got != "GET, HEAD" {
		t.Errorf("Allow = %q, want GET, HEAD", got)
	}
}

func TestUnreadableBody(t *testing.T) {
	body := iotest.ErrReader(errors.New("internal read failure"))
	req := httptest.NewRequest(http.MethodPost, "/api/calculate", body)
	req.Header.Set("Content-Type", "application/json")
	rec := httptest.NewRecorder()
	Calculate(rec, req)
	checkJSON(t, rec, http.StatusBadRequest, map[string]any{"error": "Could not read request body"})
}

func TestCalculationErrorMapping(t *testing.T) {
	rec := httptest.NewRecorder()
	writeCalculationError(rec, fmt.Errorf("wrapped: %w", calculator.ErrNonFiniteOperand))
	checkJSON(t, rec, http.StatusBadRequest, map[string]any{"error": "Operands must be finite numbers"})

	rec = httptest.NewRecorder()
	writeCalculationError(rec, errors.New("private implementation detail"))
	checkJSON(t, rec, http.StatusInternalServerError, map[string]any{"error": "Internal server error"})
}

func calculateRequestForTest(method, contentType, body string) *httptest.ResponseRecorder {
	req := httptest.NewRequest(method, "/api/calculate", strings.NewReader(body))
	if contentType != "" {
		req.Header.Set("Content-Type", contentType)
	}
	rec := httptest.NewRecorder()
	Calculate(rec, req)
	return rec
}

func checkJSON(t *testing.T, rec *httptest.ResponseRecorder, status int, want map[string]any) {
	t.Helper()
	if rec.Code != status {
		t.Fatalf("status = %d, want %d, body = %s", rec.Code, status, rec.Body)
	}
	if got := rec.Result().Header.Get("Content-Type"); got != "application/json" {
		t.Errorf("Content-Type = %q, want application/json", got)
	}
	var got map[string]any
	if err := json.Unmarshal(rec.Body.Bytes(), &got); err != nil {
		t.Fatal(err)
	}
	if !reflect.DeepEqual(got, want) {
		t.Errorf("response = %v, want %v", got, want)
	}
}
