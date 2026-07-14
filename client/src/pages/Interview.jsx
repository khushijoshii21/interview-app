import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import QuestionCard from '../components/QuestionCard'
import VideoRecorder from '../components/VideoRecorder'
import AudioRecorder from '../components/AudioRecorder'
import SubmitButton from '../components/SubmitButton'
import useRecorder from '../hooks/useRecorder'

const questions = [
  "Tell us about yourself and your background.",
  "What are your greatest strengths?",
  "Where do you see yourself in 5 years?",
  "Why do you want to work with us?",
  "Describe a challenge you faced and how you overcame it."
]

const Interview = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const candidateName = location.state?.candidateName
  const candidateEmail = location.state?.candidateEmail

  const [currentIndex, setCurrentIndex] = useState(0)
  const [recordingType, setRecordingType] = useState('video')
  const [savedRecordings, setSavedRecordings] = useState({})

  useEffect(() => {
    if (!candidateName || !candidateEmail) {
      navigate('/')
    }
  }, [candidateName, candidateEmail, navigate])

  const {
    isRecording,
    recordedBlob,
    mediaStream,
    startRecording,
    stopRecording,
    resetRecording
  } = useRecorder()

  if (!candidateName || !candidateEmail) {
    return null
  }

  const handleNext = () => {
    if (recordedBlob) {
      setSavedRecordings(prev => ({ ...prev, [currentIndex]: recordedBlob }))
    }
    resetRecording()
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1)
    } else {
      navigate('/thankyou')
    }
  }

  const handlePrevious = () => {
    if (recordedBlob) {
      setSavedRecordings(prev => ({ ...prev, [currentIndex]: recordedBlob }))
    }
    resetRecording()
    setCurrentIndex(currentIndex - 1)
  }

  const previousRecording = savedRecordings[currentIndex]

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center p-8 gap-6">
      <div className="text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--tape)]">Studio Session — {candidateName}</span>
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-[var(--text)] mt-1">Interview Session</h1>
      </div>

      <QuestionCard
        question={questions[currentIndex]}
        currentIndex={currentIndex}
        total={questions.length}
      />

      <div className="flex gap-1 bg-[var(--surface)] border border-[var(--border)] rounded-full p-1">
        <button
          onClick={() => setRecordingType('video')}
          className={`px-6 py-2 rounded-full font-medium text-sm transition ${recordingType === 'video' ? 'bg-[var(--rec)] text-white' : 'text-[var(--text-muted)]'}`}
        >
          Video
        </button>
        <button
          onClick={() => setRecordingType('audio')}
          className={`px-6 py-2 rounded-full font-medium text-sm transition ${recordingType === 'audio' ? 'bg-[var(--rec)] text-white' : 'text-[var(--text-muted)]'}`}
        >
          Audio
        </button>
      </div>

      {recordingType === 'video' ? (
        <VideoRecorder
          isRecording={isRecording}
          recordedBlob={recordedBlob}
          mediaStream={mediaStream}
          startRecording={startRecording}
          stopRecording={stopRecording}
          onRetake={resetRecording}
        />
      ) : (
        <AudioRecorder
          isRecording={isRecording}
          recordedBlob={recordedBlob}
          startRecording={startRecording}
          stopRecording={stopRecording}
          onRetake={resetRecording}
        />
      )}

      {previousRecording && !recordedBlob && (
        <div className="w-full max-w-md bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
            Previous Recording
          </span>
          {recordingType === 'video' ? (
            <video
              src={URL.createObjectURL(previousRecording)}
              controls
              className="w-full rounded-lg border border-[var(--border)] mt-2"
            />
          ) : (
            <audio
              src={URL.createObjectURL(previousRecording)}
              controls
              className="w-full mt-2"
            />
          )}
        </div>
      )}

      <SubmitButton
        recordedBlob={recordedBlob}
        question={questions[currentIndex]}
        candidateName={candidateName}
        candidateEmail={candidateEmail}
      />

      <div className="flex gap-4">
        {currentIndex > 0 && (
          <button
            onClick={handlePrevious}
            className="bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-8 py-3 rounded-full hover:bg-[var(--surface-raised)] font-medium transition"
          >
            Previous Question
          </button>
        )}
        <button
          onClick={handleNext}
          className="bg-[var(--text)] text-[#14151A] px-8 py-3 rounded-full hover:brightness-90 font-semibold transition"
        >
          {currentIndex + 1 < questions.length ? 'Next Question' : 'Finish Interview'}
        </button>
      </div>
    </div>
  )
}

export default Interview