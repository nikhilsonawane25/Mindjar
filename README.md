# 🫙 MindJar

A minimalist digital gratitude & thought jar. Drop in a passing thought, tag how
it felt, and shake the jar later to resurface one at random. Everything stays on
your device — no account, no cloud, nothing to sign up for.

![MindJar](docs/preview.png)

## Why

Journaling apps ask for too much: streaks you dread breaking, feeds you scroll,
accounts you abandon. MindJar asks for one small thing — a sentence — and turns
your kept thoughts into a jar of drifting fireflies you can revisit whenever you
want a lift.

## Features

- **Drop a thought** — a short note tagged with a mood (grateful, joyful, calm,
  hopeful, reflective, proud). Each mood glows its own color.
- **The Jar** — your entries live as softly drifting firefly orbs; the jar fills
  as you keep more. Tap any light to read the thought inside it.
- **Shake the jar** — resurface a random past thought when you need one.
- **History** — search your thoughts and filter by mood; delete anything.
- **Private by default** — stored in your browser's `localStorage`. Export a
  JSON backup anytime.
- **Responsive** — works on phone and desktop, respects reduced-motion.

## Tech stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- `localStorage` for persistence (no backend)

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

Requires Node.js 18+.

## Deploy

MindJar is a static site — any host works.

**Vercel**

```bash
npm i -g vercel
vercel        # follow the prompts; build is auto-detected
```

**Netlify**

```bash
npm i -g netlify-cli
netlify deploy --build --prod
```

Both configs (`vercel.json`, `netlify.toml`) include the SPA fallback so refreshes
resolve correctly.

## Data model

```ts
type Entry = {
  id: string        // stable unique id
  text: string      // the thought
  mood: string      // one of the mood ids
  createdAt: number  // epoch milliseconds
}
```

Stored under the key `mindjar.entries.v1`.

## Roadmap

Optional cloud sync and accounts, gentle reminders, a light "dawn" theme, and
streak milestones — all designed to stay out of the way.

## License

MIT
