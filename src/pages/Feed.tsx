import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useFeed } from '@/lib/useFeed'
import type { FeedPost } from '@/lib/types'
import { FeedCard } from '@/components/FeedCard'
import { FeedForm } from '@/components/FeedForm'

export function Feed() {
  const { posts, loading, error, createPost, updatePost, deletePost } = useFeed()
  const [showCreate, setShowCreate] = useState(false)
  const [editing, setEditing] = useState<FeedPost | null>(null)

  const handleDelete = async (id: number) => {
    if (!window.confirm('이 게시물을 삭제하시겠습니까?')) return
    try {
      await deletePost(id)
    } catch {
      alert('삭제 중 오류가 발생했습니다.')
    }
  }

  const sorted = [...posts].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )

  return (
    <main className="mx-auto max-w-portal px-6 pb-16 pt-10">
      <div className="mb-8">
        <h1 className="mb-2 text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-slate-900">
          뉴스 피드
        </h1>
        <p className="text-[0.9375rem] text-slate-500">팀 소식과 공유 사항을 시간순으로 확인하세요.</p>
      </div>

      {loading && (
        <p className="py-12 text-center text-sm text-slate-400" role="status" aria-live="polite">
          불러오는 중…
        </p>
      )}

      {error && (
        <p className="py-12 text-center text-sm text-red-500" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {sorted.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-400">
              아직 게시물이 없습니다. 첫 소식을 공유해 보세요.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {sorted.map((post) => (
                <li key={post.id}>
                  <FeedCard post={post} onEdit={setEditing} onDelete={(id) => void handleDelete(id)} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <button
        type="button"
        onClick={() => setShowCreate(true)}
        className="fixed bottom-8 right-8 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        aria-label="게시물 작성"
      >
        <Plus className="h-6 w-6" />
      </button>

      {showCreate && <FeedForm onSubmit={createPost} onClose={() => setShowCreate(false)} />}

      {editing && (
        <FeedForm
          initial={editing}
          onSubmit={(input) => updatePost(editing.id, input)}
          onClose={() => setEditing(null)}
        />
      )}
    </main>
  )
}
