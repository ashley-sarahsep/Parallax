# Parallax

A sales enablement tool that helps B2B sales reps bridge the empathy gap between
their product expertise and a prospect's reality. It generates prospect-specific
narratives ("prospect briefs") that show a prospect what their world looks like
after adopting the product — in their language, about their workflows, with their
pain points resolved in concrete terms.

See [`docs/parallax-spec.md`](docs/parallax-spec.md) for the full product
specification and [`docs/parallax-builder-context.md`](docs/parallax-builder-context.md)
for the philosophy and quality standards that guide implementation. Project
conventions live in [`CLAUDE.md`](CLAUDE.md).

## Tech stack

- **React + Vite** — client-only SPA (no backend in Phase 1)
- **Tailwind CSS** over a CSS-custom-property design-token layer (`src/styles/tokens.css`)
- **Dexie.js / IndexedDB** for persistence, behind a swappable service (`src/services/storage.js`)
- **Claude API** via the Anthropic SDK (browser), key supplied by the user in Settings
- **React Router** for a flat route structure

## Getting started

```bash
npm install
npm run dev
```

Then open the app and add your Claude API key under **Settings**. The key is
stored in your browser's localStorage and sent only to Anthropic.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build

## Project structure

```
src/
├── components/
│   ├── common/     # Button, EmptyState, …
│   └── layout/     # Shell, Sidebar
├── context/        # App-level state (React Context + useReducer)
├── pages/          # Routed screens
├── services/       # storage (Dexie), ai (Claude)
└── styles/         # tokens.css — the design-token source of truth
```

## Build status (Phase 1)

Following the build order in `CLAUDE.md`:

1. ✅ **Project scaffolding** — Vite + React + Tailwind + Dexie + Router, design
   tokens, app shell, route structure, Settings with API-key entry.
2. ✅ **Product context setup** — repeatable-section form + Claude document import.
3. ✅ **Prospect profile creation** — light creation form + detail hub (Context /
   Outputs tabs), context that compounds over time.
4. ✅ **Research enrichment** — three parallel web searches, findings streamed in
   as accept / edit / dismiss cards.
5. ✅ **Prospect Brief generation** — streaming into a TipTap editor, reading view
   first with edit-on-click, version history.
6. ✅ **Other outputs** — demo talking points, follow-up one-pager, discovery
   discovery questions (talking points and one-pager use the prospect brief as context;
   discovery questions deliberately do not).

## Branching workflow

`acceptance` (development) → `staging` (testing) → `production` (deployed).
