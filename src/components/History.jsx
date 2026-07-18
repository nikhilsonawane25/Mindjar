import { useMemo, useState } from 'react'
import { MOODS, getMood } from '../constants/moods.js'
import { formatDate } from '../utils/format.js'

export default function History({ entries, onDelete }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return entries.filter((e) => {
      const matchesMood = filter === 'all' || e.mood === filter
      const matchesText = !q || e.text.toLowerCase().includes(q)
      return matchesMood && matchesText
    })
  }, [entries, query, filter])

  if (entries.length === 0) {
    return (
      <div className="pane rounded-3xl p-10 text-center">
        <p className="font-display text-lg text-moon/90">Nothing kept yet</p>
        <p className="mt-1 text-sm text-muted">
          The thoughts you save will gather here.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your thoughts…"
          className="w-full rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-moon placeholder:text-muted/60 focus:border-horizon/60 focus:outline-none"
        />
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          <FilterChip active={filter === 'all'} onClick={() => setFilter('all')}>
            All
          </FilterChip>
          {MOODS.map((m) => (
            <FilterChip
              key={m.id}
              active={filter === m.id}
              onClick={() => setFilter(m.id)}
              color={m.color}
            >
              {m.emoji} {m.label}
            </FilterChip>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">
          No thoughts match that. Try another word or mood.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((entry) => {
            const mood = getMood(entry.mood)
            return (
              <li
                key={entry.id}
                className="pane group flex items-start gap-3 rounded-2xl p-4"
              >
                <span
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    background: mood.color,
                    boxShadow: `0 0 8px ${mood.color}`,
                  }}
                  aria-hidden
                />
                <div className="min-w-0 flex-1">
                  <p className="whitespace-pre-wrap break-words text-moon">{entry.text}</p>
                  <p className="mt-1.5 text-xs text-muted">
                    {mood.emoji} {mood.label} · {formatDate(entry.createdAt)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDelete(entry.id)}
                  aria-label="Delete this thought"
                  className="rounded-full p-1.5 text-muted opacity-0 transition hover:bg-white/10 hover:text-moon focus:opacity-100 group-hover:opacity-100"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M4 7h16M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2m-7 4v6m4-6v6M6 7l1 13a2 2 0 002 2h6a2 2 0 002-2l1-13"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function FilterChip({ active, onClick, color, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition ${
        active
          ? 'border-transparent text-night'
          : 'border-white/12 text-moon/75 hover:border-white/30'
      }`}
      style={active ? { background: color || '#e8a87c' } : undefined}
    >
      {children}
    </button>
  )
}
