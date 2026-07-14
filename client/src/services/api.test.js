import { submitResponse } from './api'
import axios from 'axios'

vi.mock('axios')

describe('api - submitResponse', () => {
  const mockFile = new File(['test'], 'response.webm', { type: 'video/webm' })
  const mockQuestion = 'Tell us about yourself'

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('calls axios.post with correct URL', async () => {
    axios.post.mockResolvedValue({ data: { message: 'Success' } })
    await submitResponse(mockFile, mockQuestion)
    expect(axios.post).toHaveBeenCalledWith(
      'http://localhost:8000/api/submit',
      expect.any(FormData)
    )
  })

  it('returns response data on success', async () => {
    axios.post.mockResolvedValue({ data: { message: 'Success' } })
    const result = await submitResponse(mockFile, mockQuestion)
    expect(result).toEqual({ message: 'Success' })
  })

  it('throws error when request fails', async () => {
    axios.post.mockRejectedValue(new Error('Network error'))
    await expect(submitResponse(mockFile, mockQuestion)).rejects.toThrow('Network error')
  })
})