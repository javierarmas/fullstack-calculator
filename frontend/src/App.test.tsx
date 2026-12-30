import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('renders the calculator heading in the main landmark', () => {
  render(<App />)

  const heading = screen.getByRole('heading', { level: 1, name: 'Calculator' })
  expect(screen.getByRole('main')).toContainElement(heading)
})
