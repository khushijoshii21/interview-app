import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SubmitButton from './SubmitButton'
import { submitResponse } from '../services/api'

vi.mock('../services/api', () => ({
  submitResponse: vi.fn()
}))

describe('SubmitButton', () => {
  const mockBlob = new Blob(['test'], { type: 'video/webm' })
  const mockQuestion = 'Tell us about yourself'

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('is disabled when no recording exists', () => {
    render(<SubmitButton recordedBlob={null} question={mockQuestion} />)
    expect(screen.getByRole('button', { name: 'Submit Response' })).toBeDisabled()
  })

  it('is enabled when recording exists', () => {
    render(<SubmitButton recordedBlob={mockBlob} question={mockQuestion} />)
    expect(screen.getByRole('button', { name: 'Submit Response' })).toBeEnabled()
  })

  it('shows success message after successful submit', async () => {
    submitResponse.mockResolvedValue({ message: 'Success' })
    render(<SubmitButton recordedBlob={mockBlob} question={mockQuestion} />)

    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Submit Response' }))

    await waitFor(() => {
      expect(screen.getByText('Response submitted successfully!')).toBeInTheDocument()
    })
  })

  it('shows error message when submit fails', async () => {
    submitResponse.mockRejectedValue(new Error('Network error'))
    render(<SubmitButton recordedBlob={mockBlob} question={mockQuestion} />)

    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: 'Submit Response' }))

    await waitFor(() => {
      expect(screen.getByText('Something went wrong. Please try again.')).toBeInTheDocument()
    })
  })
})