import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import Calculator from './Calculator'

const fetchMock = vi.fn<typeof fetch>()
const display = () => screen.getByRole('status', { name: 'Calculator display' })
const button = (name: string) => screen.getByRole('button', { name })

function setup() {
  const user = userEvent.setup()
  render(<Calculator />)
  return user
}

beforeEach(() => {
  fetchMock.mockReset()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => vi.unstubAllGlobals())

test('keeps editable decimals and removes leading zeros and extra separators', async () => {
  const user = setup()
  await user.keyboard('00012.')
  expect(display()).toHaveTextContent(/^12\.$/)
  await user.keyboard('.00')
  expect(display()).toHaveTextContent(/^12\.00$/)
  await user.click(button('Backspace'))
  expect(display()).toHaveTextContent(/^12\.0$/)
  await user.keyboard('{Escape}.00')
  expect(display()).toHaveTextContent(/^0\.00$/)
  await user.click(button('Clear'))
  expect(display()).toHaveTextContent(/^0$/)
  expect(fetchMock).not.toHaveBeenCalled()
})

test('uses the same actions for keypad clicks and keyboard input, including negative operands', async () => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(Response.json({ result: 15 }))
  for (const label of ['5', 'Toggle sign', 'Multiply', 'Toggle sign', '3', 'Equals']) {
    await user.click(button(label))
  }
  expect(fetchMock.mock.calls[0][1]?.body).toBe(JSON.stringify({ operation: 'multiply', a: -5, b: -3 }))
  expect(screen.getByText('-5 × -3 =')).toBeVisible()
  expect(display()).toHaveTextContent(/^15$/)
  await user.keyboard('2')
  expect(display()).toHaveTextContent(/^2$/)
  expect(screen.queryByText('-5 × -3 =')).not.toBeInTheDocument()
})

test.each([
  ['10+5', 'add', 10, 5, 15],
  ['10-15', 'subtract', 10, 15, -5],
  ['12*8', 'multiply', 12, 8, 96],
  ['10/4', 'divide', 10, 4, 2.5],
  ['0/5', 'divide', 0, 5, 0],
  ['2^3', 'power', 2, 3, 8],
  ['200%15', 'percentage', 200, 15, 30],
] as const)('submits %s from the keyboard', async (keys, operation, a, b, result) => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(Response.json({ result }))
  await user.keyboard(keys + '{Enter}')
  expect(fetchMock).toHaveBeenCalledTimes(1)
  expect(fetchMock.mock.calls[0][1]?.body).toBe(JSON.stringify({ operation, a, b }))
  expect(display().textContent).toBe(String(result))
})

test('uses power on a negative base and reuses the result as a percentage amount', async () => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(Response.json({ result: 16 }))
    .mockResolvedValueOnce(Response.json({ result: 4 }))
  await user.keyboard('4')
  await user.click(button('Toggle sign'))
  await user.click(button('Power'))
  expect(button('Power')).toHaveAttribute('aria-pressed', 'true')
  await user.keyboard('2=')
  expect(screen.getByText('(-4) ^ 2 =')).toBeVisible()
  expect(display().textContent).toBe('16')
  await user.click(button('Percentage'))
  expect(button('Percentage')).toHaveAttribute('aria-pressed', 'true')
  await user.keyboard('25=')
  expect(screen.getByText('25% of 16 =')).toBeVisible()
  expect(display().textContent).toBe('4')
  expect(JSON.parse(String(fetchMock.mock.calls[1][1]?.body))).toEqual({ operation: 'percentage', a: 16, b: 25 })
})

test('takes a square root immediately and can take the root of a previous result', async () => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(Response.json({ result: 9 }))
    .mockResolvedValueOnce(Response.json({ result: 3 }))
  await user.keyboard('81')
  await user.click(button('Square root'))
  expect(screen.getByText('√(81) =')).toBeVisible()
  expect(display().textContent).toBe('9')
  await user.click(button('Square root'))
  expect(display().textContent).toBe('3')
  expect(fetchMock.mock.calls.map(([, init]) => JSON.parse(String(init?.body)))).toEqual([
    { operation: 'sqrt', a: 81 }, { operation: 'sqrt', a: 9 },
  ])
})

test('preserves a pending operation and sends the unrounded root as its second operand', async () => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(Response.json({ result: 1.4142135623730951 }))
    .mockResolvedValueOnce(Response.json({ result: 11.414213562373096 }))
  await user.keyboard('10+')
  expect(button('Square root')).toBeDisabled()
  await user.keyboard('2')
  await user.click(button('Square root'))
  expect(screen.getByText('10 +')).toBeVisible()
  expect(display().textContent).toBe('1.41421356237')
  await user.keyboard('{Enter}')
  expect(JSON.parse(String(fetchMock.mock.calls[1][1]?.body))).toEqual({
    operation: 'add', a: 10, b: 1.4142135623730951,
  })
  expect(display().textContent).toBe('11.4142135624')
})

test('corrects a negative radicand after a domain error', async () => {
  const user = setup()
  const error = 'Square root requires a non-negative number'
  fetchMock.mockResolvedValueOnce(Response.json({ error }, { status: 422 }))
    .mockResolvedValueOnce(Response.json({ result: 3 }))
  await user.keyboard('9')
  await user.click(button('Toggle sign'))
  await user.click(button('Square root'))
  expect(await screen.findByRole('alert')).toHaveTextContent(error)
  await user.click(button('Toggle sign'))
  await user.click(button('Square root'))
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(display().textContent).toBe('3')
  expect(JSON.parse(String(fetchMock.mock.calls[1][1]?.body))).toEqual({ operation: 'sqrt', a: 9 })
})

test('replaces consecutive operators, ignores incomplete requests and preserves the second operand', async () => {
  const user = setup()
  await user.keyboard('=7+-=')
  expect(button('Subtract')).toHaveAttribute('aria-pressed', 'true')
  expect(button('Add')).toHaveAttribute('aria-pressed', 'false')
  await user.keyboard('4*')
  expect(screen.getByText('7 −')).toBeVisible()
  expect(display().textContent).toBe('4')
  expect(fetchMock).not.toHaveBeenCalled()
  await user.keyboard('{Backspace}{Backspace}')
  expect(display().textContent).toBe('7')
  expect(screen.queryByText('7 −')).not.toBeInTheDocument()
})

test('formats results for display but reuses the original API number', async () => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(Response.json({ result: 0.30000000000000004 }))
    .mockResolvedValueOnce(Response.json({ result: 0.3333333333333333 }))
  await user.keyboard('0.1+0.2=')
  expect(display().textContent).toBe('0.3')
  await user.keyboard('/0.9=')
  expect(fetchMock.mock.calls[1][1]?.body).toBe(JSON.stringify({ operation: 'divide', a: 0.30000000000000004, b: 0.9 }))
  expect(display().textContent).toBe('0.333333333333')
})

test('reuses zero, strips negative zero and shortens large results', async () => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(new Response('{"result":-0}'))
    .mockResolvedValueOnce(Response.json({ result: 1e15 }))
  await user.keyboard('0*5=')
  expect(display().textContent).toBe('0')
  await user.keyboard('+1000000000000000=')
  expect(fetchMock.mock.calls[1][1]?.body).toContain('"a":0')
  expect(display().textContent).toBe('1e+15')
})

test('shows the division error and lets the user correct the divisor', async () => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(Response.json({ error: 'Division by zero is not allowed' }, { status: 422 }))
    .mockResolvedValueOnce(Response.json({ result: 2.5 }))
  await user.keyboard('5/0=')
  expect(await screen.findByRole('alert')).toHaveTextContent('Division by zero is not allowed')
  await user.keyboard('2=')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(display().textContent).toBe('2.5')
})

test('allows retry after a network failure and sends Enter only once with a key focused', async () => {
  const user = setup()
  fetchMock.mockRejectedValueOnce(new TypeError('offline')).mockResolvedValueOnce(Response.json({ result: 6 }))
  await user.keyboard('3+')
  await user.click(button('3'))
  await user.keyboard('{Enter}')
  expect(await screen.findByRole('alert')).toHaveTextContent('Unable to reach')
  await user.keyboard('{Enter}')
  expect(fetchMock).toHaveBeenCalledTimes(2)
  expect(display().textContent).toBe('6')
})

test('blocks duplicate submissions and ignores a late response after clearing', async () => {
  const user = setup()
  let resolveFirst!: (response: Response) => void
  fetchMock.mockReturnValueOnce(new Promise(resolve => { resolveFirst = resolve }))
    .mockResolvedValueOnce(Response.json({ result: 9 }))
  await user.keyboard('2+4=={Enter}7')
  expect(fetchMock).toHaveBeenCalledTimes(1)
  expect(button('Equals')).toBeDisabled()
  expect(screen.getByText('Calculating…')).toBeVisible()
  await user.click(button('Clear'))
  expect(fetchMock.mock.calls[0][1]?.signal?.aborted).toBe(true)
  expect(screen.queryByText('Calculating…')).not.toBeInTheDocument()
  await user.keyboard('3*3=')
  await act(async () => resolveFirst(Response.json({ result: 6 })))
  expect(display().textContent).toBe('9')
})

test('ignores browser shortcuts and clears an error with Escape', async () => {
  const user = setup()
  fetchMock.mockResolvedValueOnce(new Response('bad response'))
  await user.keyboard('4{Control>}2{/Control}+1=')
  expect(fetchMock.mock.calls[0][1]?.body).toContain('"a":4')
  expect(await screen.findByRole('alert')).toHaveTextContent('Invalid calculator response')
  await user.keyboard('{Escape}')
  expect(display().textContent).toBe('0')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
