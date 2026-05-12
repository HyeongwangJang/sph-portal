import { Link } from '@tanstack/react-router'

const NAV_ITEMS = [
  { to: '/', label: '링크' },
  { to: '/feed', label: '피드' },
] as const

const NAV_BASE =
  'rounded-md px-3 py-1.5 text-[0.875rem] font-medium transition-colors'
const NAV_ACTIVE = 'bg-slate-900 text-white'
const NAV_INACTIVE = 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-[rgba(250,250,250,0.85)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-portal items-center gap-8 px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-600" aria-hidden="true" />
          <span className="text-[1.05rem] font-bold tracking-[-0.02em] text-slate-900">
            SPH In-House Portal
          </span>
        </Link>
        <nav aria-label="주 메뉴" className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className={NAV_BASE}
              activeProps={{ className: `${NAV_BASE} ${NAV_ACTIVE}` }}
              inactiveProps={{ className: `${NAV_BASE} ${NAV_INACTIVE}` }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
