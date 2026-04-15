import { useState } from 'react'
import { useLinks } from '@/lib/useLinks'
import { CategoryPills } from '@/components/CategoryPills'
import { LinkList } from '@/components/LinkList'

export function Home() {
  const { links, categories, loading, error } = useLinks()
  const [selectedCategory, setSelectedCategory] = useState('전체')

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
          <LinkList links={links} selectedCategory={selectedCategory} />
        </>
      )}
    </main>
  )
}
