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
	ErrNegativeRoot         = errors.New("square root requires a non-negative number")
	ErrFractionalPower      = errors.New("negative bases require an integer exponent")
	ErrZeroNegativePower    = errors.New("zero cannot have a negative exponent")
	ErrNonFiniteResult      = errors.New("result is not a finite number")
)

// SquareRoot returns the principal real square root of a.
func SquareRoot(a float64) (float64, error) {
	if !isFinite(a) {
		return 0, ErrNonFiniteOperand
	}
	if a < 0 {
		return 0, ErrNegativeRoot
	}
	return math.Sqrt(a), nil
}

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
	case "power":
		if a == 0 && b < 0 {
			return 0, ErrZeroNegativePower
		}
		if a < 0 && math.Trunc(b) != b {
			return 0, ErrFractionalPower
		}
		// Follow math.Pow's convention that zero raised to zero is one.
		result = math.Pow(a, b)
	case "percentage":
		result = a * (b / 100)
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
