import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleStart = () => {
    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    navigate('/interview', { state: { candidateName: name.trim(), candidateEmail: email.trim() } })
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center p-8">
      <div className="max-w-lg w-full text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--tape)]">Interview Studio</span>
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-[var(--text)] mt-3 mb-4">
          Roll the Tape
        </h1>
        <p className="text-[var(--text-muted)] mb-8 leading-relaxed">
          You'll be asked a series of questions. Record your response to each one, review it, and re-take if you need to.
        </p>

        <div className="flex flex-col gap-3 mb-6 text-left">
          <div>
            <label className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full mt-1 bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] rounded-lg px-4 py-2.5 outline-none focus:border-[var(--tape)] transition"
            />
          </div>
          <div>
            <label className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full mt-1 bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] rounded-lg px-4 py-2.5 outline-none focus:border-[var(--tape)] transition"
            />
          </div>
          {error && <p className="font-mono text-sm text-[var(--rec)]">{error}</p>}
        </div>

        <button
          onClick={handleStart}
          className="flex items-center gap-2 mx-auto bg-[var(--rec)] text-white px-8 py-3 rounded-full text-lg font-medium hover:brightness-110 transition"
        >
          <span className="w-2 h-2 rounded-full bg-white rec-dot" />
          Start Interview
        </button>
        <button
          onClick={() => navigate('/admin')}
          className="block mx-auto mt-6 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--tape)] transition"
        >
          View Submission Log →
        </button>
      </div>
    </div>
  )
}

export default Home