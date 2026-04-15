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
| `main` | Production releases |
| `develop` | Next release integration |
| `feature/*` | New features |
| `bugfix/*` | Bug fixes |
| `release/*` | Release preparation |
| `hotfix/*` | Urgent production fixes |
| `support/*` | Long-term support |

### Versioning

- Semantic versioning (`MAJOR.MINOR.PATCH`)
- Version tag prefix: _(none — use plain `v1.0.0` format, e.g. `v1.2.3`)_

### PR & Merge Rules

- Always use **rebase & squash** when merging PRs
- Feature branches cut from `develop`, merged back into `develop`
- Hotfix branches cut from `main`, merged into both `main` and `develop`
- Release branches cut from `develop`, merged into `main` and `develop`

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
- Do not commit directly to `main` or `develop` — always branch
- Follow git flow branch naming strictly
- When creating PRs, use squash merge strategy
- TypeScript is mandatory — enforce strict types, avoid `any`
- No backend calls — do not introduce fetch/axios patterns unless data source is confirmed
