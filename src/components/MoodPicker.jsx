import { MOODS } from '../constants/moods.js'

export default function MoodPicker({ value, onChange, size = 'md' }) {
  const chip = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm'
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Mood">
      {MOODS.map((m) => {
        const active = m.id === value
        return (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(m.id)}
            className={`flex items-center gap-1.5 rounded-full border transition ${chip} ${
              active
                ? 'border-transparent text-night'
                : 'border-white/12 text-moon/80 hover:border-white/30'
            }`}
            style={active ? { background: m.color } : undefined}
          >
            <span aria-hidden>{m.emoji}</span>
            {m.label}
          </button>
        )
      })}
    </div>
  )
}
