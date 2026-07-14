import { useState, useEffect } from 'react'
import { submitResponse } from '../services/api'

const SubmitButton = ({ recordedBlob, question, candidateName, candidateEmail }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  useEffect(() => {
    setMessage('')
    setIsError(false)
  }, [question])

  const handleSubmit = async () => {
    if (!recordedBlob) return

    setIsSubmitting(true)
    try {
      const file = new File([recordedBlob], 'response.webm', { type: recordedBlob.type })
      await submitResponse(file, question, candidateName, candidateEmail)
      setMessage('Response submitted successfully!')
      setIsError(false)
    } catch (error) {
      setMessage('Something went wrong. Please try again.')
      setIsError(true)
    }
    setIsSubmitting(false)
  }

  return (
    <div className="flex flex-col items-center gap-3 mt-2">
      <button
        onClick={handleSubmit}
        disabled={!recordedBlob || isSubmitting}
        className="bg-[var(--tape)] text-[#14151A] px-8 py-3 rounded-full font-semibold hover:brightness-110 disabled:opacity-30 disabled:cursor-not-allowed transition"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Response'}
      </button>
      {message && (
        <p className={`font-mono text-sm ${isError ? 'text-[var(--rec)]' : 'text-[var(--text)]'}`}>
          {message}
        </p>
      )}
    </div>
  )
}

export default SubmitButton