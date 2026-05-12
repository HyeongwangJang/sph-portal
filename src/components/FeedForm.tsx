import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import type { CreateFeedPostInput, FeedPost } from '@/lib/types'

const AUTHOR_KEY = 'sph_feed_author'

interface Props {
  initial?: FeedPost
  onSubmit: (input: CreateFeedPostInput) => Promise<void>
  onClose: () => void
}

export function FeedForm({ initial, onSubmit, onClose }: Props) {
  const [author, setAuthor] = useState(
    () => initial?.author ?? localStorage.getItem(AUTHOR_KEY) ?? '',
  )
  const [content, setContent] = useState(initial?.content ?? '')
  const [url, setUrl] = useState(initial?.url ?? '')
  const [submitting, setSubmitting] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const focusRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  useEffect(() => {
    focusRef.current?.focus()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErr(null)
    setSubmitting(true)
    try {
      const trimmedAuthor = author.trim()
      await onSubmit({
        author: trimmedAuthor,
        content: content.trim(),
        url: url.trim() || undefined,
      })
      if (trimmedAuthor) localStorage.setItem(AUTHOR_KEY, trimmedAuthor)
      onClose()
    } catch (error) {
      setErr(error instanceof Error ? error.message : '저장 중 오류가 발생했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={initial ? '게시물 수정' : '게시물 작성'}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            {initial ? '게시물 수정' : '새 게시물'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-3.5">
          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-slate-600">작성자 *</span>
            <input
              ref={focusRef as React.RefObject<HTMLInputElement>}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              placeholder="이름"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-slate-600">내용 *</span>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={4}
              className="resize-y rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              placeholder="공유할 소식을 적어주세요."
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-medium text-slate-600">링크 (선택)</span>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              type="url"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              placeholder="https://example.com"
            />
          </label>

          {err && <p className="text-xs text-red-500">{err}</p>}

          <div className="mt-1 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting ? '저장 중…' : initial ? '수정' : '게시'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
