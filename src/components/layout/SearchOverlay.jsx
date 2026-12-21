import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { CATEGORIES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isSearchOpen) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 80)
      return () => window.clearTimeout(id)
    }
    setQuery('')
    return undefined
  }, [isSearchOpen])

  useEffect(() => {
    if (!isSearchOpen) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isSearchOpen, setIsSearchOpen])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS.slice(0, 4)
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search Krishna Stationery"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsSearchOpen(false)}
            className="absolute inset-0 bg-royal-dark/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full bg-white border-b border-line shadow-2xl"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <div className="flex items-center gap-3 pb-4 border-b-2 border-royal">
                <Search className="h-5 w-5 text-royal shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search notebooks, fountain pens, watercolors, geometry kits..."
                  className="w-full text-base sm:text-lg text-ink placeholder:text-ink-muted/70 focus:outline-none bg-transparent"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs font-semibold text-ink-muted hover:text-royal cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2 rounded-full bg-cream-soft text-royal hover:bg-cream transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted mr-1">
                  Quick browse:
                </span>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setQuery(cat.title.split(' ')[0])}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-cream-soft text-royal border border-cream-muted hover:bg-cream transition-colors cursor-pointer"
                  >
                    {cat.title}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                    {query.trim()
                      ? `${results.length} matching product${results.length === 1 ? '' : 's'}`
                      : 'Popular picks'}
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsSearchOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-royal hover:text-orange-dark transition-colors"
                  >
                    View all products
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {results.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto pr-1">
                    {results.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center gap-3.5 p-2.5 rounded-xl border border-line hover:border-royal/40 hover:bg-cream-soft/60 transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 rounded-lg object-cover bg-cream-soft shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-ink truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-ink-muted truncate">
                            {item.category}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-royal tabular-nums shrink-0">
                          ₹{item.price}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-10 text-center bg-cream-soft/60 rounded-2xl border border-line">
                    <p className="text-sm font-semibold text-ink">
                      No stationery found for &ldquo;{query}&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      Try searching for notebooks, pens, watercolors, or planner.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
