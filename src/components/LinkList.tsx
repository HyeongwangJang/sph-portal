import { getChoseong } from 'es-hangul'
import type { Link } from '@/lib/types'
import { LinkCard } from './LinkCard'

interface Props {
  links: Link[]
  selectedCategory: string
  searchQuery: string
  onEdit: (link: Link) => void
  onDelete: (id: number) => void
}

function matchesSearch(title: string, query: string): boolean {
  const trimmed = query.trim()
  if (!trimmed) return true
  if (title.toLowerCase().includes(trimmed.toLowerCase())) return true
  const queryChoseong = getChoseong(trimmed).trim()
  if (!queryChoseong) return false
  return getChoseong(title).includes(queryChoseong)
}

export function LinkList({ links, selectedCategory, searchQuery, onEdit, onDelete }: Props) {
  const byCategory =
    selectedCategory === '전체' ? links : links.filter((l) => l.category === selectedCategory)
  const filtered = byCategory.filter((l) => matchesSearch(l.title, searchQuery))

  if (filtered.length === 0) {
    const message = searchQuery.trim()
      ? '검색 결과가 없습니다.'
      : '해당 카테고리에 링크가 없습니다.'
    return <p className="py-12 text-center text-sm text-slate-400">{message}</p>
  }

  const grouped = filtered.reduce<Record<string, Link[]>>((acc, link) => {
    const key = link.category
    if (!acc[key]) acc[key] = []
    acc[key].push(link)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {Object.entries(grouped).map(([category, items]) => (
        <section key={category} aria-labelledby={`section-${category}`}>
          <p
            id={`section-${category}`}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.07em] text-slate-400"
          >
            {category}
          </p>
          <ul className="flex flex-col gap-2.5">
            {items.map((link) => (
              <li key={link.id}>
                <LinkCard link={link} onEdit={onEdit} onDelete={onDelete} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
