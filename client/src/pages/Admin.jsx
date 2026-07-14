import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSubmissions } from '../services/api'

const Admin = () => {
  const navigate = useNavigate()
  const [submissions, setSubmissions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const data = await getSubmissions()
        setSubmissions(data)
      } catch (err) {
        setError('Failed to load submissions. Is the backend running?')
      }
      setIsLoading(false)
    }
    fetchSubmissions()
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center p-8 gap-6">
      <div className="text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--tape)]">Call Sheet</span>
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-[var(--text)] mt-1">Submission Log</h1>
      </div>

      <button
        onClick={() => navigate('/')}
        className="bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-6 py-2 rounded-full hover:bg-[var(--surface-raised)] font-medium transition"
      >
        Back to Home
      </button>

      {isLoading && <p className="font-mono text-sm text-[var(--text-muted)]">Loading submissions...</p>}
      {error && <p className="font-mono text-sm text-[var(--rec)]">{error}</p>}

      {!isLoading && !error && submissions.length === 0 && (
        <p className="font-mono text-sm text-[var(--text-muted)]">No submissions yet.</p>
      )}

      {!isLoading && submissions.length > 0 && (
        <div className="w-full max-w-4xl bg-[var(--surface)] border border-[var(--border)] rounded-xl overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[var(--surface-raised)]">
              <tr className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                <th className="p-3">ID</th>
                <th className="p-3">Candidate</th>
                <th className="p-3">Email</th>
                <th className="p-3">Question</th>
                <th className="p-3">File</th>
                <th className="p-3">Submitted At</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((s) => (
                <tr key={s.id} className="border-t border-[var(--border)] text-[var(--text)]">
                  <td className="p-3 font-mono text-sm">{String(s.id).padStart(3, '0')}</td>
                  <td className="p-3">{s.candidate_name}</td>
                  <td className="p-3 font-mono text-sm text-[var(--text-muted)]">{s.candidate_email}</td>
                  <td className="p-3">{s.question}</td>
                  <td className="p-3 font-mono text-sm text-[var(--text-muted)]">{s.filename}</td>
                  <td className="p-3 font-mono text-sm text-[var(--text-muted)]">{new Date(s.submitted_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Admin