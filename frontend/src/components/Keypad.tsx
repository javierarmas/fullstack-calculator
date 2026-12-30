import type { ReactNode } from 'react'

type Operator = 'add' | 'subtract' | 'multiply' | 'divide'

type KeypadProps = {
  selectedOperator?: Operator
  disabled?: boolean
}

type Key = {
  label: string
  symbol?: ReactNode
  operator?: Operator
  kind?: 'utility' | 'equals' | 'zero' | 'decimal'
}

const keys: Key[] = [
  { label: 'Clear', symbol: 'C', kind: 'utility' },
  { label: 'Toggle sign', symbol: '±', kind: 'utility' },
  {
    label: 'Backspace',
    kind: 'utility',
    symbol: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-1.5-.7L2 12l5.5-6.3A2 2 0 0 1 9 5Z" />
        <path d="m11 9 6 6m0-6-6 6" />
      </svg>
    ),
  },
  { label: 'Divide', symbol: '÷', operator: 'divide' },
  { label: '7' },
  { label: '8' },
  { label: '9' },
  { label: 'Multiply', symbol: '×', operator: 'multiply' },
  { label: '4' },
  { label: '5' },
  { label: '6' },
  { label: 'Subtract', symbol: '−', operator: 'subtract' },
  { label: '1' },
  { label: '2' },
  { label: '3' },
  { label: 'Add', symbol: '+', operator: 'add' },
  { label: '0', kind: 'zero' },
  { label: 'Decimal point', symbol: '.', kind: 'decimal' },
  { label: 'Equals', symbol: '=', kind: 'equals' },
]

export default function Keypad({ selectedOperator, disabled }: KeypadProps) {
  // Keep keys focusable for the UI preview while actions are unavailable.
  return (
    <div className="keypad" role="group" aria-label="Calculator keypad" aria-disabled="true">
      {keys.map(({ label, symbol, operator, kind }) => (
        <button
          key={label}
          type="button"
          className="key"
          data-kind={operator ? 'operator' : kind}
          aria-label={label}
          aria-pressed={operator && operator === selectedOperator}
          disabled={disabled}
        >
          {symbol ?? label}
        </button>
      ))}
    </div>
  )
}
