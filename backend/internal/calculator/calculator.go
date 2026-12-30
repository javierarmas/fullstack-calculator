// Package calculator performs arithmetic on finite real numbers.
package calculator

import (
	"errors"
	"math"
)

var (
	ErrUnsupportedOperation = errors.New("unsupported operation")
	ErrNonFiniteOperand     = errors.New("operands must be finite numbers")
	ErrDivisionByZero       = errors.New("division by zero is not allowed")
	ErrNonFiniteResult      = errors.New("result is not a finite number")
)

// Calculate applies a binary operation without rounding the result for display.
func Calculate(operation string, a, b float64) (float64, error) {
	if !isFinite(a) || !isFinite(b) {
		return 0, ErrNonFiniteOperand
	}

	var result float64
	switch operation {
	case "add":
		result = a + b
	case "subtract":
		result = a - b
	case "multiply":
		result = a * b
	case "divide":
		if b == 0 {
			return 0, ErrDivisionByZero
		}
		result = a / b
	default:
		return 0, ErrUnsupportedOperation
	}

	if !isFinite(result) {
		return 0, ErrNonFiniteResult
	}
	return result, nil
}

func isFinite(n float64) bool {
	return !math.IsNaN(n) && !math.IsInf(n, 0)
}
