import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { calculate } from '../api/calculatorApi'
import { operators, type CalculationRequest, type CalculatorKey, type Operator } from '../types/calculator'

type State = {
  entry: string
  pending?: { first: string | number; operation: Operator }
  result?: number
  expression?: string
  error?: string
  isLoading?: boolean
}

const initial: State = { entry: '' }

const shortcuts: Record<string, CalculatorKey> = {
  '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide',
  '^': 'power', '%': 'percentage',
  '.': '.', Enter: 'equals', '=': 'equals', Backspace: 'backspace', Escape: 'clear',
}

function formatValue(value: string | number) {
  if (typeof value === 'string') return value === '-0' ? '0' : value
  if (value === 0) return '0'
  // Strip fractional padding without converting the rounded exponent back to a number.
  const [digits, exponent] = value.toPrecision(12).split('e')
  const trimmed = digits.includes('.') ? digits.replace(/\.?0+$/, '') : digits
  return exponent ? `${trimmed}e${exponent}` : trimmed
}

function toggleSign(entry: string) {
  return entry.startsWith('-') ? entry.slice(1) : '-' + entry
}

function edit(state: State, key: Exclude<CalculatorKey, 'clear' | 'equals' | 'sqrt'>): State {
  const { pending, result } = state
  const entry = state.error && key !== 'backspace' && key !== 'sign' ? '' : state.entry

  if (key === 'backspace') {
    if (result !== undefined) return { pending, entry: '' }
    if (pending && !entry) {
      return typeof pending.first === 'number' ? { ...initial, result: pending.first } : { entry: pending.first }
    }
    return { pending, entry: entry.slice(0, -1) }
  }
  if (key === 'sign') {
    if (result !== undefined) return { pending, entry: '', result: Number(toggleSign(String(result))) }
    return { pending, entry: toggleSign(entry) }
  }
  if (key === '.') {
    if (entry.includes('.')) return state
    return { pending, entry: entry === '-' ? '-0.' : (entry || '0') + '.' }
  }
  if (key in operators) {
    if ((pending && (entry !== '' || result !== undefined)) || entry === '-') return state
    const first = pending?.first ?? result ?? (entry || '0')
    return { entry: '', pending: { first, operation: key as Operator } }
  }
  const prefix = entry === '0' ? '' : entry === '-0' ? '-' : entry
  return { pending, entry: prefix + key }
}

export function useCalculator() {
  const [state, setState] = useState<State>(initial)
  const request = useRef<AbortController | null>(null)
  const { entry, pending, result, error, isLoading } = state
  // A square root can supply the second operand without rounding it for display.
  const current = result ?? entry
  const canTakeRoot = current !== '-' && (!pending || current !== '')
  const first = pending ? formatValue(pending.first) : ''
  const base = pending?.operation === 'power' && first.startsWith('-') ? `(${first})` : first
  const expression = pending
    ? `${base} ${operators[pending.operation]}`
    : state.expression

  async function press(key: CalculatorKey) {
    if (key === 'clear') {
      request.current?.abort()
      request.current = null
      setState(initial)
      return
    }
    if (request.current) return
    if (key !== 'equals' && key !== 'sqrt') {
      setState(previous => edit(previous, key))
      return
    }
    let payload: CalculationRequest
    let completed: string
    if (key === 'sqrt') {
      if (!canTakeRoot) return
      payload = { operation: 'sqrt', a: Number(current) }
      completed = `√(${formatValue(current) || '0'}) =`
    } else {
      if (!pending || current === '' || current === '-') return
      payload = { operation: pending.operation, a: Number(pending.first), b: Number(current) }
      completed = pending.operation === 'percentage'
        ? `${formatValue(current)}% of ${first} =`
        : `${expression} ${formatValue(current)} =`
    }
    if (!Number.isFinite(payload.a) || (payload.operation !== 'sqrt' && !Number.isFinite(payload.b))) {
      setState({ ...state, error: 'Number out of range. Clear and try again.' })
      return
    }

    const controller = new AbortController()
    request.current = controller
    setState({ ...state, isLoading: true, error: undefined })
    try {
      const value = await calculate(payload, controller.signal)
      if (!controller.signal.aborted) {
        setState({ entry: '', result: value, expression: completed, pending: key === 'sqrt' ? pending : undefined })
      }
    } catch (cause) {
      if (!controller.signal.aborted) {
        setState({ ...state, error: cause instanceof Error ? cause.message : 'Calculation failed.' })
      }
    } finally {
      if (request.current === controller) request.current = null
    }
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return
    const key = /^\d$/.test(event.key) ? event.key as CalculatorKey : shortcuts[event.key]
    if (!key) return
    event.preventDefault()
    void press(key)
  })

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => onKeyDown(event)
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      request.current?.abort()
    }
  }, [])

  return {
    value: formatValue(current) || '0',
    expression, selectedOperator: pending?.operation, canTakeRoot, isLoading, error, press,
  }
}
