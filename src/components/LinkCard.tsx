import { ArrowUpRight } from 'lucide-react'
import type { Link } from '@/lib/types'
import { LinkTypeIcon } from './LinkTypeIcon'

interface Props {
  link: Link
}

export function LinkCard({ link }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex cursor-pointer items-center gap-3.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-blue-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      aria-label={`${link.title} — ${link.description} (새 탭에서 열림)`}
    >
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[10px] bg-slate-100">
        <LinkTypeIcon type={link.type} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[0.9375rem] font-medium leading-snug text-slate-900">
          {link.title}
        </p>
        {link.description && (
          <p className="mt-0.5 truncate text-[0.8125rem] text-slate-500">{link.description}</p>
        )}
      </div>

      <div className="flex-shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600">
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </div>
    </a>
  )
}
