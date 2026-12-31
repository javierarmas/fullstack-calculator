import type { CalculationRequest, CalculationResponse } from '../types/calculator'

const unavailable = 'Unable to reach the calculator. Please try again.'
const invalidResponse = 'Invalid calculator response. Please try again.'

function isCalculationResponse(data: unknown): data is CalculationResponse {
  if (!data || typeof data !== 'object' || Object.keys(data).length !== 1) return false
  return (
    ('result' in data && Number.isFinite(data.result)) ||
    ('error' in data && typeof data.error === 'string' && data.error.trim() !== '')
  )
}

export async function calculate(request: CalculationRequest, signal: AbortSignal): Promise<number> {
  let response: Response
  try {
    response = await fetch('/api/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal,
    })
  } catch (error) {
    if (signal.aborted) throw error
    throw new Error(unavailable)
  }

  if (response.status >= 500) {
    throw new Error('Calculator service unavailable. Please try again.')
  }

  const data: unknown = await response.json().catch(() => null)
  if (isCalculationResponse(data)) {
    if (response.ok && 'result' in data) return data.result
    if (!response.ok && 'error' in data) throw new Error(data.error)
  }
  throw new Error(invalidResponse)
}
