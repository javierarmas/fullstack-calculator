import { afterEach, expect, test, vi } from 'vitest'
import { calculate } from './calculatorApi'

const request = { operation: 'subtract', a: 3, b: 5 } as const
const signal = new AbortController().signal

afterEach(() => vi.unstubAllGlobals())

test('sends a square root with just the first operand', async () => {
  const fetch = vi.fn().mockResolvedValue(Response.json({ result: 9 }))
  vi.stubGlobal('fetch', fetch)
  await expect(calculate({ operation: 'sqrt', a: 81 }, signal)).resolves.toBe(9)
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ operation: 'sqrt', a: 81 })
})

test('posts a JSON calculation and returns the numeric result', async () => {
  const fetch = vi.fn().mockResolvedValue(Response.json({ result: -2 }))
  vi.stubGlobal('fetch', fetch)

  await expect(calculate(request, signal)).resolves.toBe(-2)
  expect(fetch).toHaveBeenCalledWith('/api/calculate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: expect.any(String),
    signal,
  })
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual(request)
})

test.each([400, 422])('reports the API message for HTTP %i', async status => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ error: 'Invalid operand' }, { status })))
  await expect(calculate(request, signal)).rejects.toThrow('Invalid operand')
})

test('hides internal server errors', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('Internal details', { status: 500 })))
  await expect(calculate(request, signal)).rejects.toThrow('Calculator service unavailable')
})

test('explains a network failure', async () => {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')))
  await expect(calculate(request, signal)).rejects.toThrow('Unable to reach the calculator')
})

const invalidBodies = ['null', '{}', 'not JSON', '{"result":"0"}', '{"result":1e309}', '{"result":1,"error":"x"}']

test.each(invalidBodies)('rejects an invalid response: %s', async body => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(body)))
  await expect(calculate(request, signal)).rejects.toThrow('Invalid calculator response')
})
