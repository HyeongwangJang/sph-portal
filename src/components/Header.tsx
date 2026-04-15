export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-[rgba(250,250,250,0.85)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-portal items-center px-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-600" aria-hidden="true" />
          <span className="text-[1.05rem] font-bold tracking-[-0.02em] text-slate-900">
            SPH In-House Portal
          </span>
        </div>
      </div>
    </header>
  )
}
