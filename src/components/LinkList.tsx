import type { Link } from '@/lib/types'
import { LinkCard } from './LinkCard'

interface Props {
  links: Link[]
  selectedCategory: string
  onEdit: (link: Link) => void
  onDelete: (id: number) => void
}

export function LinkList({ links, selectedCategory, onEdit, onDelete }: Props) {
  const filtered =
    selectedCategory === '전체' ? links : links.filter((l) => l.category === selectedCategory)

  if (filtered.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-slate-400">
        해당 카테고리에 링크가 없습니다.
      </p>
    )
  }

  const grouped = filtered.reduce<Record<string, Link[]>>((acc, link) => {
    const key = link.category
    if (!acc[key]) acc[key] = []
    acc[key].push(link)
    return acc
  }, {})

  return (
    <div className="space-y-1">
      {Object.entries(grouped).map(([category, items]) => (
        <section key={category} aria-labelledby={`section-${category}`}>
          <p
            id={`section-${category}`}
            className="mb-3 mt-7 text-xs font-semibold uppercase tracking-[0.07em] text-slate-400 first:mt-0"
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
