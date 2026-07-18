import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import Jar from './components/Jar.jsx'
import AddEntry from './components/AddEntry.jsx'
import ShakeResult from './components/ShakeResult.jsx'
import History from './components/History.jsx'
import { useEntries } from './hooks/useEntries.js'

export default function App() {
  const { entries, addEntry, deleteEntry, streak } = useEntries()
  const [view, setView] = useState('jar') // 'jar' | 'history'
  const [composerOpen, setComposerOpen] = useState(false)
  const [shaking, setShaking] = useState(false)
  const [revealed, setRevealed] = useState(null)

  const shake = useCallback(() => {
    if (entries.length === 0 || shaking) return
    setShaking(true)
    setTimeout(() => {
      const pick = entries[Math.floor(Math.random() * entries.length)]
      setRevealed(pick)
      setShaking(false)
    }, 650)
  }, [entries, shaking])

  const exportEntries = useCallback(() => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mindjar-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [entries])

  return (
    <div className="sky stars min-h-full">
      <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-5 pb-28 pt-6 sm:px-6">
        <Header count={entries.length} streak={streak} />

        {/* View toggle */}
        <nav className="mx-auto mt-6 flex gap-1 rounded-full bg-white/5 p-1 text-sm">
          <TabButton active={view === 'jar'} onClick={() => setView('jar')}>
            The Jar
          </TabButton>
          <TabButton active={view === 'history'} onClick={() => setView('history')}>
            History
          </TabButton>
        </nav>

        <main className="mt-8 flex-1">
          {view === 'jar' ? (
            <div className="flex flex-col items-center">
              <Jar
                entries={entries}
                shaking={shaking}
                onOrbClick={(e) => setRevealed(e)}
              />

              <button
                type="button"
                onClick={shake}
                disabled={entries.length === 0}
                className="mt-9 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-moon transition hover:border-white/35 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Shake the jar
              </button>
              {entries.length === 0 && (
                <p className="mt-3 text-xs text-muted">
                  Add a thought first, then give it a shake.
                </p>
              )}
            </div>
          ) : (
            <div>
              <History entries={entries} onDelete={deleteEntry} />
              {entries.length > 0 && (
                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={exportEntries}
                    className="text-xs text-muted underline-offset-4 hover:text-moon hover:underline"
                  >
                    Export as JSON
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Floating add button */}
      <button
        type="button"
        onClick={() => setComposerOpen(true)}
        aria-label="Add a thought"
        className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full bg-horizon px-6 py-3.5 font-semibold text-night shadow-[0_12px_30px_-8px_rgba(232,168,124,0.7)] transition hover:brightness-105 active:scale-95"
      >
        + Add a thought
      </button>

      <AddEntry
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        onAdd={addEntry}
      />
      <ShakeResult
        entry={revealed}
        onClose={() => setRevealed(null)}
        onShakeAgain={shake}
        canShakeAgain={entries.length > 1}
      />
    </div>
  )
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-5 py-2 transition ${
        active ? 'bg-white/10 text-moon' : 'text-muted hover:text-moon'
      }`}
    >
      {children}
    </button>
  )
}
