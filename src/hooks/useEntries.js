import { useCallback, useEffect, useMemo, useState } from 'react'
import { loadEntries, saveEntries, makeId } from '../utils/storage.js'
import { DEFAULT_MOOD } from '../constants/moods.js'

export function useEntries() {
  const [entries, setEntries] = useState(() => loadEntries())

  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  const addEntry = useCallback((text, mood = DEFAULT_MOOD) => {
    const clean = text.trim()
    if (!clean) return null
    const entry = { id: makeId(), text: clean, mood, createdAt: Date.now() }
    setEntries((prev) => [entry, ...prev])
    return entry
  }, [])

  const deleteEntry = useCallback((id) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const clearAll = useCallback(() => setEntries([]), [])

  // Day-streak: consecutive calendar days (ending today or yesterday) with at least one entry.
  const streak = useMemo(() => computeStreak(entries), [entries])

  return { entries, addEntry, deleteEntry, clearAll, streak }
}

function dayKey(ts) {
  const d = new Date(ts)
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

function computeStreak(entries) {
  if (entries.length === 0) return 0
  const days = new Set(entries.map((e) => dayKey(e.createdAt)))
  const cursor = new Date()
  // If nothing today, the streak may still be alive through yesterday.
  if (!days.has(dayKey(cursor.getTime()))) {
    cursor.setDate(cursor.getDate() - 1)
    if (!days.has(dayKey(cursor.getTime()))) return 0
  }
  let count = 0
  while (days.has(dayKey(cursor.getTime()))) {
    count += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return count
}
