import { ArrowUpRight, Pencil, Trash2 } from 'lucide-react'
import type { Link } from '@/lib/types'
import { LinkTypeIcon } from './LinkTypeIcon'

interface Props {
  link: Link
  onEdit: (link: Link) => void
  onDelete: (id: number) => void
}

export function LinkCard({ link, onEdit, onDelete }: Props) {
  return (
    <div className="group relative flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-blue-300 hover:shadow-md">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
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

        <div className="flex-shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 group-hover:opacity-0">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </div>
      </a>

      <div className="absolute right-3 top-1/2 flex -translate-y-1/2 gap-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
        <button
          type="button"
          onClick={() => onEdit(link)}
          className="rounded-md bg-white p-1.5 text-slate-400 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 hover:text-blue-600"
          aria-label={`${link.title} 수정`}
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(link.id)}
          className="rounded-md bg-white p-1.5 text-slate-400 shadow-sm ring-1 ring-slate-200 hover:bg-red-50 hover:text-red-600"
          aria-label={`${link.title} 삭제`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
