import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Space Quiz', () => {
  it('shows questions and records a correct answer', () => {
    render(<App />)

    expect(screen.getByText('Which planet is known as the Red Planet?')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Mars' }))

    expect(screen.getByText('1', { selector: 'strong' })).toBeInTheDocument()
  })

  it('shows the final score after completing the quiz', () => {
    render(<App />)

    const answers = ['Mars', 'Jupiter', 'Milky Way', 'The Moon']

    answers.forEach((answer) => {
      fireEvent.click(screen.getByRole('button', { name: answer }))
      fireEvent.click(screen.getByRole('button', { name: /next question|see results/i }))
    })

    expect(screen.getByText('Perfect orbit!')).toBeInTheDocument()
    expect(screen.getByText('4', { selector: 'strong' })).toBeInTheDocument()
  })
})
