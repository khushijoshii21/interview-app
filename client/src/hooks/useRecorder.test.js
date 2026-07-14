import { renderHook, act } from '@testing-library/react'
import useRecorder from './useRecorder'

const mockStop = vi.fn()
const mockStart = vi.fn()
const mockGetTracks = vi.fn(() => [{ stop: vi.fn() }])

const mockMediaRecorder = {
  start: mockStart,
  stop: mockStop,
  ondataavailable: null,
  onstop: null,
  mimeType: 'video/webm'
}

vi.stubGlobal('MediaRecorder', function() { return mockMediaRecorder })

vi.stubGlobal('navigator', {
  mediaDevices: {
    getUserMedia: vi.fn().mockResolvedValue({
      getTracks: mockGetTracks
    })
  }
})

describe('useRecorder', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockMediaRecorder.ondataavailable = null
    mockMediaRecorder.onstop = null
    navigator.mediaDevices.getUserMedia.mockResolvedValue({
      getTracks: mockGetTracks
    })
  })

  it('starts with correct initial state', () => {
    const { result } = renderHook(() => useRecorder())
    expect(result.current.isRecording).toBe(false)
    expect(result.current.recordedBlob).toBeNull()
    expect(result.current.mediaStream).toBeNull()
  })

  it('sets isRecording to true when startRecording is called', async () => {
    const { result } = renderHook(() => useRecorder())
    await act(async () => {
      await result.current.startRecording('video')
    })
    expect(result.current.isRecording).toBe(true)
  })

  it('calls getUserMedia with video and audio constraints for video type', async () => {
    const { result } = renderHook(() => useRecorder())
    await act(async () => {
      await result.current.startRecording('video')
    })
    expect(navigator.mediaDevices.getUserMedia).toHaveBeenCalledWith({
      video: true,
      audio: true
    })
  })

  it('calls getUserMedia with audio only constraints for audio type', async () => {
    const { result } = renderHook(() => useRecorder())
    await act(async () => {
      await result.current.startRecording('audio')
    })
    expect(navigator.mediaDevices.getUserMedia).toHaveBeenCalledWith({
      audio: true
    })
  })

  it('sets isRecording to false when stopRecording is called', async () => {
    const { result } = renderHook(() => useRecorder())
    await act(async () => {
      await result.current.startRecording('video')
    })
    act(() => {
      mockMediaRecorder.stop = vi.fn(() => {
        if (mockMediaRecorder.onstop) mockMediaRecorder.onstop()
      })
      result.current.stopRecording()
    })
    expect(result.current.isRecording).toBe(false)
  })

  it('resets all state when resetRecording is called', async () => {
    const { result } = renderHook(() => useRecorder())
    await act(async () => {
      await result.current.startRecording('video')
    })
    act(() => {
      result.current.resetRecording()
    })
    expect(result.current.isRecording).toBe(false)
    expect(result.current.recordedBlob).toBeNull()
    expect(result.current.mediaStream).toBeNull()
  })

  it('combines chunks into a blob when recording stops', async () => {
    const { result } = renderHook(() => useRecorder())
    await act(async () => {
      await result.current.startRecording('video')
    })
    act(() => {
      mockMediaRecorder.ondataavailable({
        data: new Blob(['chunk1'], { type: 'video/webm' })
      })
    })
    act(() => {
      mockMediaRecorder.onstop()
    })
    expect(result.current.recordedBlob).toBeInstanceOf(Blob)
  })
})