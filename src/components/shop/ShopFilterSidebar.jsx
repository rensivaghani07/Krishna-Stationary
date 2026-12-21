import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, SlidersHorizontal, Star, X } from 'lucide-react'

const RATING_OPTIONS = [
  { value: 0, label: 'All ratings' },
  { value: 4.5, label: '4.5 & up' },
  { value: 4.8, label: '4.8 & up' },
]

function FilterContent({
  categories,
  categoryCounts,
  selectedCategory,
  onSelectCategory,
  maxPrice,
  priceCeiling,
  onChangeMaxPrice,
  minRating,
  onChangeMinRating,
  flags,
  onToggleFlag,
  onClearAll,
  hasActiveFilters,
}) {
  return (
    <div className="space-y-7">
      {/* Categories */}
      <div>
        <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-royal mb-3">
          Categories
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-royal text-white font-semibold'
                : 'text-ink-muted hover:bg-cream-soft hover:text-royal'
            }`}
          >
            <span>All Stationery</span>
            <span
              className={`text-xs tabular-nums px-2 py-0.5 rounded-full ${
                selectedCategory === 'all'
                  ? 'bg-white/20 text-white'
                  : 'bg-cream-soft text-royal'
              }`}
            >
              {categoryCounts.all}
            </span>
          </button>

          {categories.map((cat) => {
            const active = selectedCategory === cat.slug
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-royal text-white font-semibold'
                    : 'text-ink-muted hover:bg-cream-soft hover:text-royal'
                }`}
              >
                <span className="truncate pr-2">{cat.title}</span>
                <span
                  className={`text-xs tabular-nums px-2 py-0.5 rounded-full shrink-0 ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-cream-soft text-royal'
                  }`}
                >
                  {categoryCounts[cat.slug] || 0}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-6 border-t border-line">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-royal">
            Max Price
          </h3>
          <span className="text-sm font-bold text-royal tabular-nums">
            ₹{maxPrice}
          </span>
        </div>
        <input
          type="range"
          min={250}
          max={priceCeiling}
          step={50}
          value={maxPrice}
          onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-royal cursor-pointer"
        />
        <div className="flex items-center justify-between mt-1.5 text-[11px] font-medium text-ink-muted tabular-nums">
          <span>₹250</span>
          <span>₹{priceCeiling}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[400, 700, 1000, priceCeiling].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChangeMaxPrice(preset)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer tabular-nums ${
                maxPrice === preset
                  ? 'bg-cream border-orange text-royal'
                  : 'bg-white border-line text-ink-muted hover:border-royal/40 hover:text-royal'
              }`}
            >
              {preset === priceCeiling ? 'Any' : `≤ ₹${preset}`}
            </button>
          ))}
        </div>
      </div>

      {/* Collections */}
      <div className="pt-6 border-t border-line">
        <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-royal mb-3">
          Collections
        </h3>
        <div className="space-y-2.5">
          {[
            { key: 'onSale', label: 'On Sale / Discounted' },
            { key: 'bestSeller', label: 'Best Sellers' },
            { key: 'newArrival', label: 'New Arrivals' },
            { key: 'inStock', label: 'In Stock Only' },
          ].map((opt) => (
            <label
              key={opt.key}
              className="flex items-center gap-2.5 text-sm text-ink cursor-pointer select-none group"
            >
              <input
                type="checkbox"
                checked={flags[opt.key]}
                onChange={() => onToggleFlag(opt.key)}
                className="h-4 w-4 rounded border-line accent-royal cursor-pointer"
              />
              <span className="group-hover:text-royal transition-colors">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="pt-6 border-t border-line">
        <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-royal mb-3">
          Customer Rating
        </h3>
        <div className="space-y-1.5">
          {RATING_OPTIONS.map((opt) => {
            const active = minRating === opt.value
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeMinRating(opt.value)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-cream text-royal font-semibold border border-cream-muted'
                    : 'text-ink-muted hover:bg-cream-soft hover:text-royal border border-transparent'
                }`}
              >
                {opt.value > 0 && (
                  <Star className="h-3.5 w-3.5 text-orange fill-orange shrink-0" />
                )}
                <span>{opt.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="pt-4 border-t border-line">
          <button
            type="button"
            onClick={onClearAll}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-royal/25 text-xs font-bold text-royal hover:bg-cream-soft transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  )
}

export function ShopFilterSidebar(props) {
  const { mobileOpen, onCloseMobile, hasActiveFilters } = props

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="Product filters"
        className="hidden lg:block lg:col-span-3"
      >
        <div className="sticky top-[104px] rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-line">
            <div className="flex items-center gap-2 text-royal">
              <SlidersHorizontal className="h-4 w-4" />
              <h2 className="font-display text-lg font-semibold">Filters</h2>
            </div>
            {hasActiveFilters && (
              <span className="h-2 w-2 rounded-full bg-orange" aria-label="Filters active" />
            )}
          </div>
          <FilterContent {...props} />
        </div>
      </aside>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="lg:hidden fixed inset-0 z-50 flex justify-start"
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="absolute inset-0 bg-royal-dark/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="relative z-10 w-full max-w-xs bg-white h-full flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-line">
                <div className="flex items-center gap-2 text-royal">
                  <SlidersHorizontal className="h-4 w-4" />
                  <h2 className="font-display text-lg font-semibold">Filters</h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close filters"
                  className="p-2 rounded-full bg-cream-soft text-royal hover:bg-cream transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-5">
                <FilterContent {...props} />
              </div>
              <div className="px-5 py-4 border-t border-line bg-cream-soft/50">
                <button
                  type="button"
                  onClick={onCloseMobile}
                  className="w-full py-2.5 rounded-full bg-royal text-white text-sm font-semibold hover:bg-royal-dark transition-colors cursor-pointer"
                >
                  Show Results
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
