import { useEffect, useState } from 'react'
import Orb from './Orb.jsx'

export default function Jar({ entries, shaking, onOrbClick }) {
  // Cap how many orbs render for performance; the count label shows the true total.
  const visible = entries.slice(0, 60)
  const [tapHint, setTapHint] = useState(false)

  useEffect(() => {
    if (entries.length > 0) setTapHint(true)
  }, [entries.length])

  return (
    <div className="relative mx-auto w-full max-w-[300px] select-none">
      <div className={shaking ? 'animate-shakejar' : ''}>
        {/* Lid band */}
        <div className="relative z-20 mx-auto h-5 w-[68%] rounded-t-xl border border-white/15 bg-white/10" />
        <div className="relative z-20 mx-auto -mt-[1px] h-3 w-[76%] rounded-md border border-white/15 bg-white/[0.07]" />

        {/* Jar body */}
        <div
          className="pane relative mx-auto -mt-1 h-[360px] w-full overflow-hidden rounded-b-[46px] rounded-t-2xl"
          style={{
            boxShadow:
              'inset 0 2px 30px rgba(255,255,255,0.06), 0 30px 60px -30px rgba(0,0,0,0.6)',
          }}
        >
          {/* Left glass highlight */}
          <div className="pointer-events-none absolute left-4 top-6 bottom-8 w-3 rounded-full bg-gradient-to-b from-white/25 via-white/5 to-transparent" />

          {/* The fireflies */}
          {visible.map((entry, i) => (
            <Orb
              key={entry.id}
              entry={entry}
              index={i}
              total={visible.length}
              onClick={() => onOrbClick?.(entry)}
            />
          ))}

          {/* Empty state */}
          {entries.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8 text-center">
              <span
                className="h-4 w-4 animate-glow rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, #fff, #ffcf7a 55%, transparent)',
                  boxShadow: '0 0 16px 6px rgba(255,207,122,0.7)',
                }}
              />
              <p className="font-display text-lg text-moon/90">Your jar is empty</p>
              <p className="text-sm text-muted">
                Drop in one thing you noticed today.
              </p>
            </div>
          )}
        </div>
      </div>

      {entries.length > 0 && tapHint && (
        <p className="mt-4 text-center text-xs text-muted">
          Tap a light to read the thought inside it.
        </p>
      )}
    </div>
  )
}
