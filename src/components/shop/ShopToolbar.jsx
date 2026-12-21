import { ArrowUpDown, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Top Rated' },
  { value: 'discount-desc', label: 'Biggest Savings' },
  { value: 'newest', label: 'Newest First' },
]

export function ShopToolbar({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  onOpenMobileFilters,
  activeFilterCount,
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products, pens, watercolors, notebooks..."
            aria-label="Search shop products"
            className="w-full h-11 pl-10 pr-9 rounded-full bg-white border border-line text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-royal cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Mobile Filter Trigger */}
          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="lg:hidden inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white border border-line text-sm font-semibold text-royal hover:bg-cream-soft transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="h-5 min-w-[20px] px-1.5 rounded-full bg-orange text-ink text-[11px] font-bold flex items-center justify-center tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort Select */}
          <div className="relative flex-1 sm:flex-initial">
            <ArrowUpDown className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-royal pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sort products"
              className="w-full sm:w-auto h-11 pl-9 pr-8 rounded-full bg-white border border-line text-sm font-semibold text-royal focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 transition-all cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Grid / List View Switcher */}
          <div
            className="hidden sm:inline-flex items-center p-1 rounded-full bg-cream-soft border border-line"
            role="group"
            aria-label="Product layout view"
          >
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`h-9 w-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-royal text-white shadow-xs'
                  : 'text-ink-muted hover:text-royal'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`h-9 w-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-royal text-white shadow-xs'
                  : 'text-ink-muted hover:text-royal'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Quick Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
            selectedCategory === 'all'
              ? 'bg-royal text-white border-royal'
              : 'bg-white text-ink-muted border-line hover:border-royal/40 hover:text-royal'
          }`}
        >
          All
        </button>
        {categories.map((cat) => {
          const active = selectedCategory === cat.slug
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                active
                  ? 'bg-royal text-white border-royal'
                  : 'bg-white text-ink-muted border-line hover:border-royal/40 hover:text-royal'
              }`}
            >
              {cat.title}
            </button>
          )
        })}
      </div>
    </div>
  )
}
