import { useCalculator } from '../hooks/useCalculator'
import Display from './Display'
import Keypad from './Keypad'

export default function Calculator() {
  const { value, expression, error, isLoading, selectedOperator, press } = useCalculator()

  return (
    <section className="calculator" aria-labelledby="calculator-title">
      <header className="calculator-header">
        <svg className="calculator-mark" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M6 10h8m-4-4v8m8-4h8M7 19l6 6m0-6-6 6m11-5h8m-8 4h8" />
        </svg>
        <h1 id="calculator-title">Calculator</h1>
      </header>
      <Display value={value} expression={expression} error={error} isLoading={isLoading} />
      <Keypad selectedOperator={selectedOperator} disabled={isLoading} onPress={press} />
    </section>
  )
}
