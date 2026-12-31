import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import App from './App'
import Display from './components/Display'
import Keypad from './components/Keypad'

test('opens with an accessible calculator display showing zero', () => {
  render(<App />)

  const heading = screen.getByRole('heading', { level: 1, name: 'Calculator' })
  expect(screen.getByRole('main')).toContainElement(heading)
  expect(screen.getByRole('status', { name: 'Calculator display' })).toHaveTextContent(/^0$/)
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

test('shows advanced and basic controls in reading order', () => {
  render(<App />)

  const keypad = screen.getByRole('group', { name: 'Calculator keypad' })
  const buttons = within(keypad).getAllByRole('button')
  const labels = [
    'Power', 'Square root', 'Percentage',
    'Clear', 'Toggle sign', 'Backspace', 'Divide',
    '7', '8', '9', 'Multiply',
    '4', '5', '6', 'Subtract',
    '1', '2', '3', 'Add',
    '0', 'Decimal point', 'Equals',
  ]
  expect(buttons).toHaveLength(labels.length)
  buttons.forEach((button, index) => expect(button).toHaveAccessibleName(labels[index]))
})

test('keyboard focus moves through the keypad in visual order', async () => {
  const user = userEvent.setup()
  render(<App />)

  for (const button of screen.getAllByRole('button')) {
    await user.tab()
    expect(button).toHaveFocus()
  }
})

test('preserves the expression and the complete numeric text supplied to the display', () => {
  render(<Display expression="42 ×" value="-123456789012.3456789" />)

  expect(screen.getByText('42 ×')).toBeVisible()
  expect(screen.getByRole('status')).toHaveTextContent('-123456789012.3456789')
})

test('announces loading and error messages when provided', () => {
  const { rerender } = render(<Display value="0" isLoading />)
  expect(screen.getByText('Calculating…')).toHaveAttribute('role', 'status')

  rerender(<Display value="0" error="Unable to reach the server" />)
  expect(screen.queryByText('Calculating…')).not.toBeInTheDocument()
  expect(screen.getByRole('alert')).toHaveTextContent('Unable to reach the server')
})

test('identifies the selected operator and supports disabling the keypad', () => {
  const onPress = vi.fn()
  const { rerender } = render(<Keypad selectedOperator="divide" onPress={onPress} />)
  expect(screen.getByRole('button', { pressed: true })).toHaveAccessibleName('Divide')

  rerender(<Keypad disabled onPress={onPress} />)
  expect(screen.queryByRole('button', { pressed: true })).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Clear' })).toBeEnabled()
  expect(screen.getByRole('button', { name: 'Equals' })).toBeDisabled()
})
