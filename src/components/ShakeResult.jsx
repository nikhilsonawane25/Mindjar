import { getMood } from '../constants/moods.js'
import { formatDate } from '../utils/format.js'

export default function ShakeResult({ entry, onClose, onShakeAgain, canShakeAgain }) {
  if (!entry) return null
  const mood = getMood(entry.mood)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="A thought from your jar"
    >
      <div className="absolute inset-0 bg-night/75 backdrop-blur-sm" onClick={onClose} />
      <div className="pane animate-rise relative w-full max-w-md rounded-3xl p-7 text-center">
        <span
          className="mx-auto mb-5 block h-3 w-3 animate-glow rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 30%, #fff, ${mood.color} 55%, transparent)`,
            boxShadow: `0 0 20px 8px ${mood.color}bb`,
          }}
        />
        <p className="mb-1 text-xs uppercase tracking-wide text-muted">
          {mood.emoji} {mood.label} · {formatDate(entry.createdAt)}
        </p>
        <blockquote className="my-4 font-display text-2xl leading-snug text-moon">
          “{entry.text}”
        </blockquote>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-2 text-sm text-muted hover:text-moon"
          >
            Close
          </button>
          {canShakeAgain && (
            <button
              type="button"
              onClick={onShakeAgain}
              className="rounded-full border border-white/15 px-5 py-2 text-sm font-semibold text-moon transition hover:border-white/35"
            >
              Shake again
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
