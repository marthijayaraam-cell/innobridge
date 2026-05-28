function Star({ filled }) {

  return (
    <svg
      viewBox="0 0 24 24"
      className={filled ? 'text-brand-accent' : 'text-slate-300'}
      fill="currentColor"
      width="16"
      height="16"
      aria-hidden="true"
    >
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  )
}

export default function Stars({ rating, outOf = 5 }) {
  const safeRating = Number.isFinite(rating) ? rating : 0
  const rounded = Math.max(0, Math.min(outOf, safeRating))

  // Simple display: fill stars based on 1..outOf using rounded rating.
  const filledCount = Math.round(rounded)

  return (
    <div className="inline-flex items-center gap-1">
      {Array.from({ length: outOf }).map((_, i) => (
        <Star key={i} filled={i + 1 <= filledCount} />
      ))}
      <span className="ml-1 text-xs font-bold text-slate-600">{rounded.toFixed(1)}</span>
    </div>
  )
}



