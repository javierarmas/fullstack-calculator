import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { calculate } from '../api/calculatorApi'
import { operators, type CalculatorKey, type Operator } from '../types/calculator'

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

function edit(state: State, key: Exclude<CalculatorKey, 'clear' | 'equals'>): State {
  const { pending, result } = state
  const entry = state.error && key !== 'backspace' ? '' : state.entry

  if (key === 'backspace') {
    if (pending && !entry) {
      return typeof pending.first === 'number' ? { ...initial, result: pending.first } : { entry: pending.first }
    }
    return { pending, entry: entry.slice(0, -1) }
  }
  if (key === 'sign') {
    if (result !== undefined) return { ...initial, result: Number(toggleSign(String(result))) }
    return { pending, entry: toggleSign(entry) }
  }
  if (key === '.') {
    if (entry.includes('.')) return state
    return { pending, entry: entry === '-' ? '-0.' : (entry || '0') + '.' }
  }
  if (key in operators) {
    if ((pending && entry !== '') || entry === '-') return state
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
  const expression = pending
    ? `${formatValue(pending.first)} ${operators[pending.operation]}`
    : state.expression

  async function press(key: CalculatorKey) {
    if (key === 'clear') {
      request.current?.abort()
      request.current = null
      setState(initial)
      return
    }
    if (request.current) return
    if (key !== 'equals') {
      setState(previous => edit(previous, key))
      return
    }
    if (!pending || !entry || entry === '-') return

    const a = Number(pending.first)
    const b = Number(entry)
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      setState({ ...state, error: 'Number out of range. Clear and try again.' })
      return
    }

    const controller = new AbortController()
    request.current = controller
    setState({ ...state, isLoading: true, error: undefined })
    try {
      const value = await calculate({ operation: pending.operation, a, b }, controller.signal)
      if (!controller.signal.aborted) {
        setState({ entry: '', result: value, expression: `${expression} ${formatValue(entry)} =` })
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
    value: formatValue(result ?? (entry || '0')),
    expression, selectedOperator: pending?.operation, isLoading, error, press,
  }
}
