import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import Calculator from './Calculator'

function setSystemTheme(dark: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: dark && query === '(prefers-color-scheme: dark)',
  }))
}

afterEach(() => {
  vi.unstubAllGlobals()
  localStorage.clear()
  delete document.documentElement.dataset.theme
})

test('starts with the system preference without saving it as a manual choice', () => {
  setSystemTheme(true)
  render(<Calculator />)
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeVisible()
  expect(localStorage.getItem('calculator-theme')).toBeNull()
})

test('restores the saved choice after remounting and supports both directions', async () => {
  setSystemTheme(false)
  const user = userEvent.setup()
  const first = render(<Calculator />)
  await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
  expect(localStorage.getItem('calculator-theme')).toBe('dark')
  first.unmount()
  render(<Calculator />)
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  expect(localStorage.getItem('calculator-theme')).toBe('light')
})

test('changing theme with the keyboard keeps the pending calculation intact', async () => {
  setSystemTheme(false)
  const user = userEvent.setup()
  const fetch = vi.fn()
  vi.stubGlobal('fetch', fetch)
  render(<Calculator />)
  await user.keyboard('12+3')
  await user.tab()
  await user.keyboard('{Enter}')
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(screen.getByText('12 +')).toBeVisible()
  expect(screen.getByRole('status', { name: 'Calculator display' })).toHaveTextContent(/^3$/)
  expect(fetch).not.toHaveBeenCalled()
})

test('Enter calculates after keyboard input resumes from the theme button', async () => {
  setSystemTheme(false)
  const user = userEvent.setup()
  const fetch = vi.fn().mockResolvedValue(Response.json({ result: 5 }))
  vi.stubGlobal('fetch', fetch)
  render(<Calculator />)
  await user.tab()
  await user.keyboard('{Enter}')
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  await user.keyboard('2+3{Enter}')
  expect(fetch).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('status', { name: 'Calculator display' })).toHaveTextContent(/^5$/)
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
})

test('Enter finishes the calculation after switching themes with the mouse', async () => {
  setSystemTheme(false)
  const user = userEvent.setup()
  const fetch = vi.fn().mockResolvedValue(Response.json({ result: 14 }))
  vi.stubGlobal('fetch', fetch)
  render(<Calculator />)

  await user.keyboard('7*')
  await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
  await user.keyboard('2{Enter}')

  expect(fetch).toHaveBeenCalledTimes(1)
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(screen.getByRole('status', { name: 'Calculator display' })).toHaveTextContent(/^14$/)
})

test('keeps the selected power operation when switching from dark to light', async () => {
  setSystemTheme(true)
  const user = userEvent.setup()
  const fetch = vi.fn().mockResolvedValue(Response.json({ result: 8 }))
  vi.stubGlobal('fetch', fetch)
  render(<Calculator />)
  await user.keyboard('2')
  await user.click(screen.getByRole('button', { name: 'Power' }))
  await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
  expect(screen.getByRole('button', { name: 'Power', pressed: true })).toBeVisible()
  await user.keyboard('3{Enter}')
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  expect(screen.getByRole('status', { name: 'Calculator display' })).toHaveTextContent(/^8$/)
})

test('falls back to the system and can still switch if storage is blocked', async () => {
  setSystemTheme(true)
  vi.stubGlobal('localStorage', {
    getItem() { throw new Error('Access denied') },
    setItem() { throw new Error('Access denied') },
  })
  const user = userEvent.setup()
  render(<Calculator />)
  await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'light')
})
