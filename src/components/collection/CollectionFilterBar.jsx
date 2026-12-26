import { ArrowUpDown } from 'lucide-react'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Top Rated' },
  { value: 'discount-desc', label: 'Biggest Savings' },
]

export function CollectionFilterBar({
  categories,
  categoryCounts,
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  resultCount,
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-line">
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
        role="tablist"
        aria-label="Filter collection by category"
      >
        <button
          role="tab"
          type="button"
          aria-selected={selectedCategory === 'all'}
          onClick={() => onSelectCategory('all')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
            selectedCategory === 'all'
              ? 'bg-royal text-white border-royal shadow-xs'
              : 'bg-white text-ink-muted border-line hover:border-royal/40 hover:text-royal'
          }`}
        >
          <span>All</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
              selectedCategory === 'all'
                ? 'bg-white/20 text-white'
                : 'bg-cream-soft text-royal'
            }`}
          >
            {categoryCounts.all || 0}
          </span>
        </button>

        {categories.map((cat) => {
          const count = categoryCounts[cat.slug] || 0
          if (count === 0) return null
          const active = selectedCategory === cat.slug
          return (
            <button
              key={cat.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => onSelectCategory(cat.slug)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                active
                  ? 'bg-royal text-white border-royal shadow-xs'
                  : 'bg-white text-ink-muted border-line hover:border-royal/40 hover:text-royal'
              }`}
            >
              <span>{cat.title}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
                  active ? 'bg-white/20 text-white' : 'bg-cream-soft text-royal'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
        <span className="text-xs sm:text-sm text-ink-muted tabular-nums">
          <strong className="text-royal">{resultCount}</strong> item
          {resultCount === 1 ? '' : 's'}
        </span>

        <div className="relative">
          <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-royal pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort collection products"
            className="h-10 pl-9 pr-8 rounded-full bg-white border border-line text-xs sm:text-sm font-semibold text-royal focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 transition-all cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
