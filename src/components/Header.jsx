export default function Header({ count, streak }) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
          <rect x="11" y="5" width="10" height="3" rx="1.5" fill="#9a92b3" />
          <path
            d="M9 10c0-1 .8-1.6 1.8-1.6h10.4c1 0 1.8.6 1.8 1.6v13.2c0 2.1-1.7 3.8-3.8 3.8h-6.4c-2.1 0-3.8-1.7-3.8-3.8V10z"
            fill="rgba(255,255,255,0.07)"
            stroke="#b7aecf"
            strokeWidth="1"
          />
          <circle cx="14" cy="20" r="1.9" fill="#ffcf7a" />
          <circle cx="19" cy="22" r="1.6" fill="#ff9eb5" />
          <circle cx="17" cy="16" r="1.4" fill="#7ad4c8" />
        </svg>
        <span className="font-display text-xl tracking-tight text-moon">MindJar</span>
      </div>

      <div className="flex items-center gap-4 text-sm">
        {streak > 0 && (
          <span className="text-muted" title="Consecutive days you've kept a thought">
            <span className="text-moon">{streak}</span>-day streak
          </span>
        )}
        <span className="text-muted">
          <span className="text-moon">{count}</span> kept
        </span>
      </div>
    </header>
  )
}
