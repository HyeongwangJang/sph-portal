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
| Styling | Tailwind CSS |
| UI Components | shadcn/ui (base-ui primitives) |
| Node manager | pnpm |
| Package manager | pnpm |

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
```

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

## Project Structure (to be defined)

```
sph-in-house-portal/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Route-level page components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utilities and helpers
│   └── main.tsx        # App entry point
├── public/
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Code Style

- TypeScript preferred
- Components: functional, with named exports
- File naming: `PascalCase` for components, `camelCase` for utilities
- Prefer shadcn/ui primitives; extend with Tailwind utility classes
- Keep components small and composable

---

## Notes for Claude

- Run `pnpm install` before any task that touches dependencies
- Do not commit directly to `main` or `develop` — always branch
- Follow git flow branch naming strictly
- When creating PRs, use squash merge strategy
