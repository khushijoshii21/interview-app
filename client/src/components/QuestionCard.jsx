const QuestionCard = ({ question, currentIndex, total }) => {
  return (
    <div className="bg-[var(--surface)] border-l-4 border-[var(--tape)] rounded-r-xl p-6 w-full max-w-2xl">
      <span className="font-mono text-xs text-[var(--tape)] uppercase tracking-widest">
        Take {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
      <h2 className="font-display text-2xl md:text-3xl font-semibold text-[var(--text)] mt-2">
        {question}
      </h2>
    </div>
  )
}

export default QuestionCard