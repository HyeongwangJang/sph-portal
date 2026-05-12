import { ArrowUpRight, Pencil, Trash2 } from 'lucide-react'
import type { FeedPost } from '@/lib/types'

interface Props {
  post: FeedPost
  onEdit: (post: FeedPost) => void
  onDelete: (id: number) => void
}

function formatRelativeTime(iso: string): string {
  const then = new Date(iso).getTime()
  if (Number.isNaN(then)) return ''
  const diffMs = Date.now() - then
  const diffSec = Math.round(diffMs / 1000)
  if (diffSec < 60) return '방금 전'
  const diffMin = Math.round(diffSec / 60)
  if (diffMin < 60) return `${diffMin}분 전`
  const diffHour = Math.round(diffMin / 60)
  if (diffHour < 24) return `${diffHour}시간 전`
  const diffDay = Math.round(diffHour / 24)
  if (diffDay < 7) return `${diffDay}일 전`
  const date = new Date(iso)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function authorInitial(author: string): string {
  const trimmed = author.trim()
  if (!trimmed) return '?'
  return Array.from(trimmed)[0]?.toUpperCase() ?? '?'
}

export function FeedCard({ post, onEdit, onDelete }: Props) {
  return (
    <article className="group relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
      <header className="mb-2.5 flex items-center gap-2.5">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-[0.8125rem] font-semibold text-blue-700">
          {authorInitial(post.author)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.875rem] font-semibold text-slate-900">{post.author}</p>
          <p className="text-[0.75rem] text-slate-400" title={new Date(post.createdAt).toLocaleString('ko-KR')}>
            {formatRelativeTime(post.createdAt)}
          </p>
        </div>
      </header>

      <p className="whitespace-pre-wrap break-words text-[0.9375rem] leading-relaxed text-slate-700">
        {post.content}
      </p>

      {post.url && (
        <a
          href={post.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-3 py-1.5 text-[0.8125rem] font-medium text-blue-600 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <span className="max-w-[20rem] truncate">{post.url}</span>
          <ArrowUpRight className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
        </a>
      )}

      <div className="absolute right-3 top-3 flex gap-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
        <button
          type="button"
          onClick={() => onEdit(post)}
          className="rounded-md bg-white p-1.5 text-slate-400 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50 hover:text-blue-600"
          aria-label={`${post.author}님의 게시물 수정`}
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(post.id)}
          className="rounded-md bg-white p-1.5 text-slate-400 shadow-sm ring-1 ring-slate-200 hover:bg-red-50 hover:text-red-600"
          aria-label={`${post.author}님의 게시물 삭제`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  )
}
