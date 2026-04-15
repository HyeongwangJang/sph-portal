# SPH In-House Portal — CLAUDE.md

This file provides Claude Code with project context and conventions. Keep it up-to-date as the project evolves.

---

## Project Overview

Internal equipment management portal for SPH. Built with a modern React stack, deployed as an in-house web application.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React + Vite |
| Language | TypeScript (required — no plain JS) |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui (base-ui primitives) |
| Routing | TanStack Router |
| State Management | React built-in only (no external library) |
| Node manager | fnm |
| Package manager | pnpm |
| Linting / Formatting | ESLint + Prettier |

> **No external state management library** (no Zustand, Jotai, Redux, etc.) — the app is small enough for React's built-in state.
> **No TanStack Query** — there is no separate backend server.
> **No authentication** — internal tool, no login flow.

### Key Commands

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run linter
pnpm lint

# Format code
pnpm format
```

---

## Architecture

- **Frontend only** — no backend server. All data is managed client-side.
- **Deployment**: build with `pnpm build` and serve the `dist/` folder on the in-house server (static file serving via Nginx or equivalent).
- No environment-specific API URLs needed (no backend).

---

## Git Strategy — Git Flow

| Branch | Purpose |
|--------|---------|
| `main` | Production releases (tagged) |
| `develop` | Integration branch — always the release base |
| `feature/*` | New features (cut from `develop`) |
| `bugfix/*` | Bug fixes (cut from `develop`) |
| `hotfix/*` | Urgent production fixes (cut from `main`) |
| `support/*` | Long-term support |

> `release/*` branches are **not used** — releases are cut directly from `develop`.

### Versioning

- Semantic versioning (`MAJOR.MINOR.PATCH`)
- Version tag prefix: _(none — use plain `v1.0.0` format, e.g. `v1.2.3`)_

### Git Flow CLI Commands

All branching operations use the `git flow` CLI. Do **not** create or merge branches manually.

#### Feature / Bugfix

```bash
# Start
git flow feature start <name>   # or: git flow bugfix start <name>

# ... make commits ...

# Finish (merges into develop, deletes branch)
git flow feature finish <name>
```

#### Release (Develop → Main)

```bash
# Start a release branch from develop
git flow release start <version>   # e.g. git flow release start 1.2.3

# ... bump versions, update changelog if needed ...

# Finish (merges into main + develop, tags main)
git flow release finish <version>
```

#### Hotfix (Main → Main + Develop)

```bash
# Start from main
git flow hotfix start <version>

# ... fix ...

# Finish (merges into main + develop, tags main)
git flow hotfix finish <version>
```

---

## Project Structure

```
sph-in-house-portal/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Route-level page components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utilities and helpers
│   ├── routes/         # TanStack Router route definitions
│   └── main.tsx        # App entry point
├── public/
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── eslint.config.js
├── prettier.config.js
└── package.json
```

---

## Code Style

- TypeScript is **required** — do not write `.js` or `.jsx` files
- Components: functional, with named exports
- File naming: `PascalCase` for components, `camelCase` for utilities
- Prefer shadcn/ui primitives; extend with Tailwind utility classes
- Keep components small and composable
- No external state management — use `useState`, `useReducer`, `useContext` only

---

## Notes for Claude

- Run `pnpm install` before any task that touches dependencies
- Do not commit directly to `main` or `develop` — always use `git flow` commands
- Use `git flow feature start/finish`, `git flow release start/finish`, `git flow hotfix start/finish`
- Never merge branches manually — let `git flow finish` handle merges and tagging
- **Always push to GitHub** after every `git flow finish`: `git push origin main develop --tags`
- **Always update the Changelog** in `README.md` before every release — add a new entry under `## Changelog` with the version, date, and bullet-point summary of changes. Prioritize functional changes; summarize docs/config changes briefly (e.g. "README.md 수정")
- TypeScript is mandatory — enforce strict types, avoid `any`
- No backend calls — do not introduce fetch/axios patterns unless data source is confirmed
