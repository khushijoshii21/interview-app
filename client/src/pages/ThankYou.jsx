import { useNavigate } from 'react-router-dom'

const ThankYou = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center p-8">
      <div className="max-w-lg w-full text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--tape)]">That's a Wrap</span>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-[var(--text)] mt-3 mb-4">
          Thank You!
        </h1>
        <p className="text-[var(--text-muted)] mb-10 leading-relaxed">
          Your responses have been submitted successfully. We'll get back to you soon.
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-[var(--text)] text-[#14151A] px-8 py-3 rounded-full text-lg font-semibold hover:brightness-90 transition"
        >
          Go Back to Home
        </button>
      </div>
    </div>
  )
}

export default ThankYou