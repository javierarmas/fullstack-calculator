// Package api implements the HTTP endpoints for the calculator.
package api

import (
	"encoding/json"
	"errors"
	"io"
	"log"
	"mime"
	"net/http"

	"github.com/javierarmas/fullstack-calculator/backend/internal/calculator"
)

const maxBodyBytes = 4 * 1024

type calculateRequest struct {
	Operation string   `json:"operation"`
	A         *float64 `json:"a"`
	B         *float64 `json:"b"`
}

// NotFound keeps unknown API paths on the JSON error contract.
func NotFound(w http.ResponseWriter, r *http.Request) {
	writeError(w, http.StatusNotFound, "API endpoint not found")
}

// Health reports whether the HTTP server is running.
func Health(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet && r.Method != http.MethodHead {
		w.Header().Set("Allow", "GET, HEAD")
		writeError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

// Calculate validates the request and delegates arithmetic to the calculator.
func Calculate(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.Header().Set("Allow", http.MethodPost)
		writeError(w, http.StatusMethodNotAllowed, "Method not allowed")
		return
	}
	mediaType, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if err != nil || mediaType != "application/json" {
		writeError(w, http.StatusUnsupportedMediaType, "Content-Type must be application/json")
		return
	}

	body, err := io.ReadAll(http.MaxBytesReader(w, r.Body, maxBodyBytes))
	if err != nil {
		var tooLarge *http.MaxBytesError
		if errors.As(err, &tooLarge) {
			writeError(w, http.StatusRequestEntityTooLarge, "Request body too large")
		} else {
			writeError(w, http.StatusBadRequest, "Could not read request body")
		}
		return
	}

	var req calculateRequest
	if err := req.decode(body); err != nil {
		writeError(w, http.StatusBadRequest, err.Error())
		return
	}
	var result float64
	if req.Operation == "sqrt" {
		result, err = calculator.SquareRoot(*req.A)
	} else {
		result, err = calculator.Calculate(req.Operation, *req.A, *req.B)
	}
	if err != nil {
		writeCalculationError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]float64{"result": result})
}

func (req *calculateRequest) decode(body []byte) error {
	// Check exact field names first because struct decoding ignores case.
	var fields map[string]json.RawMessage
	if err := json.Unmarshal(body, &fields); err != nil || fields == nil {
		return errors.New("Invalid JSON payload")
	}
	for field := range fields {
		if field != "operation" && field != "a" && field != "b" {
			return errors.New("Unexpected request field")
		}
	}

	if err := json.Unmarshal(body, req); err != nil {
		var typeErr *json.UnmarshalTypeError
		if errors.As(err, &typeErr) && typeErr.Field == "operation" {
			return errors.New("Operation must be a string")
		}
		return errors.New("Invalid operand type")
	}
	switch {
	case req.Operation == "":
		return errors.New("Operation is required")
	case req.A == nil:
		return errors.New("Operand 'a' is required")
	case req.Operation == "sqrt":
		// An explicit null still counts as supplying a second operand.
		if _, present := fields["b"]; present {
			return errors.New("Operand 'b' must be omitted for square root")
		}
	case req.B == nil:
		return errors.New("Operand 'b' is required")
	}
	return nil
}

func writeCalculationError(w http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, calculator.ErrUnsupportedOperation):
		writeError(w, http.StatusBadRequest, "Unsupported operation")
	case errors.Is(err, calculator.ErrNonFiniteOperand):
		writeError(w, http.StatusBadRequest, "Operands must be finite numbers")
	case errors.Is(err, calculator.ErrDivisionByZero):
		writeError(w, http.StatusUnprocessableEntity, "Division by zero is not allowed")
	case errors.Is(err, calculator.ErrNegativeRoot):
		writeError(w, http.StatusUnprocessableEntity, "Square root requires a non-negative number")
	case errors.Is(err, calculator.ErrFractionalPower):
		writeError(w, http.StatusUnprocessableEntity, "Negative bases require an integer exponent")
	case errors.Is(err, calculator.ErrZeroNegativePower):
		writeError(w, http.StatusUnprocessableEntity, "Zero cannot have a negative exponent")
	case errors.Is(err, calculator.ErrNonFiniteResult):
		writeError(w, http.StatusUnprocessableEntity, "Result is not a finite number")
	default:
		log.Printf("calculation failed: %v", err)
		writeError(w, http.StatusInternalServerError, "Internal server error")
	}
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message})
}

func writeJSON(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(data); err != nil {
		log.Printf("writing JSON response: %v", err)
	}
}
