package calculator

import (
	"errors"
	"math"
	"testing"
)

func TestCalculate(t *testing.T) {
	tests := []struct {
		name      string
		operation string
		a, b      float64
		want      float64
	}{
		{"addition", "add", 10, 5, 15},
		{"zero operands", "add", 0, 0, 0},
		{"opposite signs", "add", -2.5, 2.5, 0},
		{"largest finite value", "add", math.MaxFloat64, 0, math.MaxFloat64},
		{"negative difference", "subtract", 0, 5, -5},
		{"subtract a negative", "subtract", 3.5, -1.25, 4.75},
		{"two negatives", "multiply", -5, -3, 15},
		{"decimal product", "multiply", -1.5, 2, -3},
		{"multiply by zero", "multiply", 7, 0, 0},
		{"fractional quotient", "divide", 10, 4, 2.5},
		{"negative divisor", "divide", 6, -2, -3},
		{"zero dividend", "divide", 0, 5, 0},
		{"small nonzero divisor", "divide", math.SmallestNonzeroFloat64, math.SmallestNonzeroFloat64, 1},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got, err := Calculate(tt.operation, tt.a, tt.b)
			if err != nil {
				t.Fatal(err)
			}
			if got != tt.want {
				t.Errorf("got %g, want %g", got, tt.want)
			}
		})
	}
}

func TestCalculateDecimalAddition(t *testing.T) {
	got, err := Calculate("add", 0.1, 0.2)
	if err != nil {
		t.Fatal(err)
	}
	// These decimals cannot be represented exactly in binary floating point.
	if math.IsNaN(got) || math.Abs(got-0.3) > 1e-15 {
		t.Errorf("got %g, want approximately 0.3", got)
	}
}

func TestCalculateErrors(t *testing.T) {
	tests := []struct {
		name      string
		operation string
		a, b      float64
		want      error
	}{
		{"unknown operation", "mod", 5, 2, ErrUnsupportedOperation},
		{"empty operation", "", 1, 2, ErrUnsupportedOperation},
		{"case sensitive operation", "ADD", 2, 3, ErrUnsupportedOperation},
		{"division by zero", "divide", 5, 0, ErrDivisionByZero},
		{"zero divided by zero", "divide", 0, 0, ErrDivisionByZero},
		{"negative zero divisor", "divide", 1, math.Copysign(0, -1), ErrDivisionByZero},
		{"NaN operand", "add", math.NaN(), 1, ErrNonFiniteOperand},
		{"infinite divisor", "divide", 1, math.Inf(1), ErrNonFiniteOperand},
		{"negative infinity", "multiply", math.Inf(-1), 0, ErrNonFiniteOperand},
		{"addition overflow", "add", math.MaxFloat64, math.MaxFloat64, ErrNonFiniteResult},
		{"subtraction overflow", "subtract", -math.MaxFloat64, math.MaxFloat64, ErrNonFiniteResult},
		{"multiplication overflow", "multiply", math.MaxFloat64, 2, ErrNonFiniteResult},
		{"division overflow", "divide", 1, math.SmallestNonzeroFloat64, ErrNonFiniteResult},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			_, err := Calculate(tt.operation, tt.a, tt.b)
			if !errors.Is(err, tt.want) {
				t.Errorf("got error %v, want %v", err, tt.want)
			}
		})
	}
}
