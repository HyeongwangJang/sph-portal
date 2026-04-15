import { cn } from '@/lib/utils'

interface Props {
  categories: string[]
  selected: string
  onSelect: (category: string) => void
}

export function CategoryPills({ categories, selected, onSelect }: Props) {
  return (
    <div className="mb-6 flex flex-wrap gap-1.5" role="group" aria-label="카테고리 필터">
      {categories.map((category) => {
        const isActive = category === selected
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            aria-pressed={isActive}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-[0.8125rem] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1',
              isActive
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-white text-slate-500 hover:border-blue-600 hover:text-blue-600',
            )}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
