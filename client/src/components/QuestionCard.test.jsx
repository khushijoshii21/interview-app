import { render, screen } from '@testing-library/react'
import QuestionCard from './QuestionCard'

describe('QuestionCard', () => {
  it('renders the question text correctly', () => {
    render(<QuestionCard question="Tell us about yourself." currentIndex={0} total={5} />)
    expect(screen.getByText('Tell us about yourself.')).toBeInTheDocument()
  })

  it('renders the correct question number', () => {
    render(<QuestionCard question="Tell us about yourself." currentIndex={0} total={5} />)
    expect(screen.getByText('Question 1 of 5')).toBeInTheDocument()
  })

  it('renders correct number for second question', () => {
    render(<QuestionCard question="What are your strengths?" currentIndex={1} total={5} />)
    expect(screen.getByText('Question 2 of 5')).toBeInTheDocument()
  })
})