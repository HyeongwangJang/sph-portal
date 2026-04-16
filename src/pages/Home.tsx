import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useLinks } from '@/lib/useLinks'
import type { Link } from '@/lib/types'
import { CategoryPills } from '@/components/CategoryPills'
import { LinkForm } from '@/components/LinkForm'
import { LinkList } from '@/components/LinkList'

export function Home() {
  const { links, categories, loading, error, createLink, updateLink, deleteLink } = useLinks()
  const [selectedCategory, setSelectedCategory] = useState('전체')
  const [showCreate, setShowCreate] = useState(false)
  const [editingLink, setEditingLink] = useState<Link | null>(null)

  const handleDelete = async (id: number) => {
    if (!window.confirm('이 링크를 삭제하시겠습니까?')) return
    try {
      await deleteLink(id)
    } catch {
      alert('삭제 중 오류가 발생했습니다.')
    }
  }

  return (
    <main className="mx-auto max-w-portal px-6 pb-16 pt-10">
      <div className="mb-10">
        <h1 className="mb-2 text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-slate-900">
          사내 리소스 허브
        </h1>
        <p className="text-[0.9375rem] text-slate-500">
          팀에서 자주 사용하는 도구와 링크를 한곳에서 빠르게 접근하세요.
        </p>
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
          <CategoryPills
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
          <LinkList
            links={links}
            selectedCategory={selectedCategory}
            onEdit={setEditingLink}
            onDelete={(id) => void handleDelete(id)}
          />
        </>
      )}

      <button
        type="button"
        onClick={() => setShowCreate(true)}
        className="fixed bottom-8 right-8 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        aria-label="링크 추가"
      >
        <Plus className="h-6 w-6" />
      </button>

      {showCreate && (
        <LinkForm
          onSubmit={createLink}
          onClose={() => setShowCreate(false)}
        />
      )}

      {editingLink && (
        <LinkForm
          initial={editingLink}
          onSubmit={(input) => updateLink(editingLink.id, input)}
          onClose={() => setEditingLink(null)}
        />
      )}
    </main>
  )
}
