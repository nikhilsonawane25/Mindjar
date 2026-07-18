import { useEffect, useRef, useState } from 'react'
import MoodPicker from './MoodPicker.jsx'
import { DEFAULT_MOOD } from '../constants/moods.js'

const MAX = 280

export default function AddEntry({ open, onClose, onAdd }) {
  const [text, setText] = useState('')
  const [mood, setMood] = useState(DEFAULT_MOOD)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (open) {
      setText('')
      setMood(DEFAULT_MOOD)
      // Focus after the sheet animates in.
      const t = setTimeout(() => textareaRef.current?.focus(), 120)
      return () => clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!open) return null

  function submit() {
    if (!text.trim()) return
    onAdd(text, mood)
    onClose()
  }

  const remaining = MAX - text.length

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Add a thought"
    >
      <div
        className="absolute inset-0 bg-night/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="pane animate-rise relative m-0 w-full max-w-md rounded-t-3xl p-6 sm:m-4 sm:rounded-3xl">
        <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-white/20 sm:hidden" />
        <h2 className="mb-1 font-display text-xl text-moon">What's worth keeping?</h2>
        <p className="mb-4 text-sm text-muted">
          A moment, a thank-you, a passing thought. Keep it short.
        </p>

        <textarea
          ref={textareaRef}
          value={text}
          maxLength={MAX}
          onChange={(e) => setText(e.target.value)}
          placeholder="Today I'm grateful for…"
          rows={4}
          className="w-full resize-none rounded-2xl border border-white/10 bg-black/20 p-4 font-body text-moon placeholder:text-muted/60 focus:border-horizon/60 focus:outline-none"
        />

        <div className="mb-4 mt-1 flex justify-end">
          <span
            className={`text-xs ${remaining < 30 ? 'text-horizon' : 'text-muted'}`}
          >
            {remaining}
          </span>
        </div>

        <p className="mb-2 text-xs uppercase tracking-wide text-muted">Mood</p>
        <MoodPicker value={mood} onChange={setMood} />

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-2 text-sm text-muted hover:text-moon"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={!text.trim()}
            className="rounded-full bg-horizon px-5 py-2 text-sm font-semibold text-night transition hover:brightness-105 disabled:opacity-40"
          >
            Drop in the jar
          </button>
        </div>
      </div>
    </div>
  )
}
