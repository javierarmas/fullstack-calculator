import calculatorMark from '../assets/calculator.svg'
import { useCalculator } from '../hooks/useCalculator'
import Display from './Display'
import Keypad from './Keypad'
import ThemeToggle from './ThemeToggle'

export default function Calculator() {
  const { value, expression, error, isLoading, selectedOperator, canTakeRoot, press } = useCalculator()

  return (
    <section className="calculator" aria-labelledby="calculator-title">
      <header className="calculator-header">
        <img className="calculator-mark" src={calculatorMark} alt="" />
        <h1 id="calculator-title">Calculator</h1>
        <ThemeToggle />
      </header>
      <Display value={value} expression={expression} error={error} isLoading={isLoading} />
      <Keypad
        selectedOperator={selectedOperator}
        canTakeRoot={canTakeRoot}
        disabled={isLoading}
        onPress={press}
      />
    </section>
  )
}
