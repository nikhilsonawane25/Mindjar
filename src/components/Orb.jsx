import { getMood } from '../constants/moods.js'

// Deterministic pseudo-random in [0,1) from a string seed, so an orb keeps
// its spot in the jar across re-renders instead of jumping around.
function seeded(seed, salt = 0) {
  let h = 2166136261 ^ salt
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  h = (h >>> 0) / 4294967295
  return h
}

export default function Orb({ entry, index, total, onClick }) {
  const mood = getMood(entry.mood)

  // Fill rises toward the neck of the jar as more orbs accumulate.
  const cap = 60
  const fill = Math.min(1, total / cap)
  const bandBottom = 90
  const bandTop = 90 - (14 + fill * 66)

  const rx = seeded(entry.id, 1)
  const ry = seeded(entry.id, 2)
  const left = 10 + rx * 80 // 10%–90%
  const top = bandTop + ry * (bandBottom - bandTop)

  const size = 12 + seeded(entry.id, 3) * 8 // 12–20px
  const driftDur = 5 + seeded(entry.id, 4) * 6 // 5–11s
  const delay = seeded(entry.id, 5) * -6

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${mood.label} thought — tap to read`}
      className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none"
      style={{ left: `${left}%`, top: `${top}%` }}
    >
      <span
        className="block animate-drift rounded-full"
        style={{
          '--drift-dur': `${driftDur}s`,
          animationDelay: `${delay}s`,
        }}
      >
        <span
          className="block rounded-full animate-glow transition-transform duration-300 group-hover:scale-125"
          style={{
            width: size,
            height: size,
            background: `radial-gradient(circle at 35% 30%, #fff, ${mood.color} 55%, ${mood.color}00 100%)`,
            boxShadow: `0 0 ${size * 0.7}px ${size * 0.25}px ${mood.color}aa`,
          }}
        />
      </span>
    </button>
  )
}
