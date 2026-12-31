import type { ReactNode } from 'react'
import { operators, type CalculatorKey, type Operator } from '../types/calculator'

type KeypadProps = {
  selectedOperator?: Operator
  disabled?: boolean
  canTakeRoot?: boolean
  onPress: (key: CalculatorKey) => void
}

type Key = {
  action: CalculatorKey
  label?: string
  symbol?: ReactNode
  kind?: 'utility' | 'equals' | 'zero' | 'decimal' | 'operator' | 'advanced'
}

const keys: Key[] = [
  { action: 'power', label: 'Power', symbol: 'xʸ', kind: 'advanced' },
  { action: 'sqrt', label: 'Square root', symbol: '√', kind: 'advanced' },
  { action: 'percentage', label: 'Percentage', symbol: '%', kind: 'advanced' },
  { action: 'clear', label: 'Clear', symbol: 'C', kind: 'utility' },
  { action: 'sign', label: 'Toggle sign', symbol: '±', kind: 'utility' },
  {
    action: 'backspace',
    label: 'Backspace',
    kind: 'utility',
    symbol: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-1.5-.7L2 12l5.5-6.3A2 2 0 0 1 9 5Z" />
        <path d="m11 9 6 6m0-6-6 6" />
      </svg>
    ),
  },
  { action: 'divide', label: 'Divide', symbol: operators.divide, kind: 'operator' },
  { action: '7' },
  { action: '8' },
  { action: '9' },
  { action: 'multiply', label: 'Multiply', symbol: operators.multiply, kind: 'operator' },
  { action: '4' },
  { action: '5' },
  { action: '6' },
  { action: 'subtract', label: 'Subtract', symbol: operators.subtract, kind: 'operator' },
  { action: '1' },
  { action: '2' },
  { action: '3' },
  { action: 'add', label: 'Add', symbol: operators.add, kind: 'operator' },
  { action: '0', kind: 'zero' },
  { action: '.', label: 'Decimal point', kind: 'decimal' },
  { action: 'equals', label: 'Equals', symbol: '=', kind: 'equals' },
]

export default function Keypad({ selectedOperator, disabled, canTakeRoot = true, onPress }: KeypadProps) {
  return (
    <div className="keypad" role="group" aria-label="Calculator keypad">
      {keys.map(({ action, label, symbol, kind }) => (
        <button
          key={action}
          type="button"
          className="key"
          data-kind={kind}
          aria-label={label}
          aria-pressed={action in operators ? action === selectedOperator : undefined}
          disabled={(disabled && action !== 'clear') || (action === 'sqrt' && !canTakeRoot)}
          onClick={event => {
            if (event.detail > 0) event.currentTarget.blur()
            onPress(action)
          }}
        >
          {symbol ?? action}
        </button>
      ))}
    </div>
  )
}
