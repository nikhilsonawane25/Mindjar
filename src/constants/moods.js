// Each mood carries the firefly color its orbs glow with inside the jar.
export const MOODS = [
  { id: 'grateful', label: 'Grateful', emoji: '🙏', color: '#ffcf7a' },
  { id: 'joyful', label: 'Joyful', emoji: '😊', color: '#ff9eb5' },
  { id: 'calm', label: 'Calm', emoji: '🌿', color: '#7ad4c8' },
  { id: 'hopeful', label: 'Hopeful', emoji: '✨', color: '#b5a8ff' },
  { id: 'reflective', label: 'Reflective', emoji: '🌙', color: '#8db4ff' },
  { id: 'proud', label: 'Proud', emoji: '🌟', color: '#f7b955' },
]

export const DEFAULT_MOOD = 'grateful'

const byId = Object.fromEntries(MOODS.map((m) => [m.id, m]))

export function getMood(id) {
  return byId[id] || byId[DEFAULT_MOOD]
}
