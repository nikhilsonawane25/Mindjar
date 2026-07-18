// Privacy-first persistence: everything lives in the browser, nothing leaves it.
const STORAGE_KEY = 'mindjar.entries.v1'

export function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // Keep newest first, guard against malformed records.
    return parsed
      .filter((e) => e && typeof e.text === 'string' && e.id)
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
  } catch {
    return []
  }
}

export function saveEntries(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
    return true
  } catch {
    // Quota exceeded or storage unavailable (e.g. private mode).
    return false
  }
}

// A small stable id without external dependencies.
export function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}
