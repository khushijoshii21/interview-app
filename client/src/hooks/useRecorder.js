import { useState, useRef } from 'react'

const useRecorder = () => {
    const [isRecording, setIsRecording] = useState(false)
    const [recordedBlob, setRecordedBlob] = useState(null)
    const [mediaStream, setMediaStream] = useState(null)

    const mediaRecorderRef = useRef(null)
    const chunksRef = useRef([])

    const startRecording = async (type) => {

        const constraints = type === 'video' ? { video: true, audio: true } : { audio: true }

        const stream = await navigator.mediaDevices.getUserMedia(constraints)
        setMediaStream(stream)

        chunksRef.current = []
        const mediaRecorder = new MediaRecorder(stream)
        mediaRecorderRef.current = mediaRecorder

        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                chunksRef.current.push(event.data)
            }
        }

        mediaRecorder.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: mediaRecorder.mimeType })
            setRecordedBlob(blob)
        }

        mediaRecorder.start()
        setIsRecording(true)
    }

    const stopRecording = () => {
        mediaRecorderRef.current.stop()
        mediaStream.getTracks().forEach(track => track.stop())
        setIsRecording(false)
        setMediaStream(null)
  }

    const resetRecording = () => {
    setRecordedBlob(null)
    setIsRecording(false)
    setMediaStream(null)
    chunksRef.current = []
  }

  return {
    isRecording,
    recordedBlob,
    mediaStream,
    startRecording,
    stopRecording,
    resetRecording
  }
}

export default useRecorder