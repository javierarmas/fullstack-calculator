export const operators = {
  add: '+',
  subtract: '−',
  multiply: '×',
  divide: '÷',
  power: '^',
  percentage: '%',
} as const

export type Operator = keyof typeof operators
export type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
export type CalculatorKey = Digit | Operator | '.' | 'clear' | 'backspace' | 'sign' | 'equals' | 'sqrt'

export type CalculationRequest =
  | { operation: Operator; a: number; b: number }
  | { operation: 'sqrt'; a: number; b?: never }
export type CalculationResponse = { result: number } | { error: string }
