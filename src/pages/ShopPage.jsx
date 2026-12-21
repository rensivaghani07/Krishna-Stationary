import { motion } from 'framer-motion'
import { ArrowRight, RotateCcw, SearchX, Tag, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { ProductCard } from '../components/common/ProductCard'
import { ProductListCard } from '../components/shop/ProductListCard'
import { ShopFilterSidebar } from '../components/shop/ShopFilterSidebar'
import { ShopHero } from '../components/shop/ShopHero'
import { ShopToolbar } from '../components/shop/ShopToolbar'
import { CATEGORIES } from '../data/categories'
import { PRODUCTS } from '../data/products'

const PRICE_CEILING = 1500
const INITIAL_VISIBLE = 9

const DEFAULT_FLAGS = {
  onSale: false,
  bestSeller: false,
  newArrival: false,
  inStock: false,
}

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const initialCategory = searchParams.get('category') || 'all'
  const initialSearch = searchParams.get('search') || ''
  const initialSort = searchParams.get('sort') || 'featured'

  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [sortBy, setSortBy] = useState(initialSort)
  const [maxPrice, setMaxPrice] = useState(PRICE_CEILING)
  const [minRating, setMinRating] = useState(0)
  const [flags, setFlags] = useState(DEFAULT_FLAGS)
  const [viewMode, setViewMode] = useState('grid')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)

  // Keep body scroll locked while mobile filters drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileFiltersOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileFiltersOpen])

  // Sync key filters to URL query params for shareable links
  useEffect(() => {
    const next = new URLSearchParams()
    if (selectedCategory !== 'all') next.set('category', selectedCategory)
    if (searchQuery.trim()) next.set('search', searchQuery.trim())
    if (sortBy !== 'featured') next.set('sort', sortBy)
    setSearchParams(next, { replace: true })
  }, [selectedCategory, searchQuery, sortBy, setSearchParams])

  const handleSelectCategory = (slug) => {
    setSelectedCategory(slug)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const handleSearchChange = (value) => {
    setSearchQuery(value)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const handleSortChange = (value) => {
    setSortBy(value)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const handleMaxPriceChange = (value) => {
    setMaxPrice(value)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const handleMinRatingChange = (value) => {
    setMinRating(value)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const categoryCounts = useMemo(() => {
    const counts = { all: PRODUCTS.length }
    for (const p of PRODUCTS) {
      counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1
    }
    return counts
  }, [])

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false
      if (p.price > maxPrice) return false
      if (minRating > 0 && p.rating < minRating) return false
      if (flags.onSale && !(p.originalPrice && p.originalPrice > p.price)) return false
      if (flags.bestSeller && !p.isBestSeller) return false
      if (flags.newArrival && !p.isNewArrival) return false
      if (flags.inStock && !p.inStock) return false

      if (q) {
        const haystack = [
          p.name,
          p.category,
          p.shortDescription,
          ...(p.tags || []),
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }

      return true
    })

    const sorted = [...list]
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating-desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount)
        break
      case 'discount-desc': {
        const pct = (p) =>
          p.originalPrice && p.originalPrice > p.price
            ? (p.originalPrice - p.price) / p.originalPrice
            : 0
        sorted.sort((a, b) => pct(b) - pct(a))
        break
      }
      case 'newest':
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival))
        break
      default:
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) ||
            Number(b.isBestSeller) - Number(a.isBestSeller)
        )
        break
    }

    return sorted
  }, [selectedCategory, searchQuery, sortBy, maxPrice, minRating, flags])

  const displayedProducts = filteredProducts.slice(0, visibleCount)
  const hasMore = visibleCount < filteredProducts.length

  const toggleFlag = (key) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }))
    setVisibleCount(INITIAL_VISIBLE)
  }

  const clearAllFilters = () => {
    setSelectedCategory('all')
    setSearchQuery('')
    setSortBy('featured')
    setMaxPrice(PRICE_CEILING)
    setMinRating(0)
    setFlags(DEFAULT_FLAGS)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const activeChips = useMemo(() => {
    const chips = []
    if (selectedCategory !== 'all') {
      const cat = CATEGORIES.find((c) => c.slug === selectedCategory)
      chips.push({
        key: 'category',
        label: cat ? cat.title : selectedCategory,
        onRemove: () => handleSelectCategory('all'),
      })
    }
    if (searchQuery.trim()) {
      chips.push({
        key: 'search',
        label: `"${searchQuery.trim()}"`,
        onRemove: () => handleSearchChange(''),
      })
    }
    if (maxPrice < PRICE_CEILING) {
      chips.push({
        key: 'price',
        label: `Up to ₹${maxPrice}`,
        onRemove: () => handleMaxPriceChange(PRICE_CEILING),
      })
    }
    if (minRating > 0) {
      chips.push({
        key: 'rating',
        label: `${minRating}+ stars`,
        onRemove: () => handleMinRatingChange(0),
      })
    }
    if (flags.onSale) {
      chips.push({ key: 'onSale', label: 'On Sale', onRemove: () => toggleFlag('onSale') })
    }
    if (flags.bestSeller) {
      chips.push({
        key: 'bestSeller',
        label: 'Best Sellers',
        onRemove: () => toggleFlag('bestSeller'),
      })
    }
    if (flags.newArrival) {
      chips.push({
        key: 'newArrival',
        label: 'New Arrivals',
        onRemove: () => toggleFlag('newArrival'),
      })
    }
    if (flags.inStock) {
      chips.push({
        key: 'inStock',
        label: 'In Stock Only',
        onRemove: () => toggleFlag('inStock'),
      })
    }
    return chips
  }, [selectedCategory, searchQuery, maxPrice, minRating, flags])

  const hasActiveFilters = activeChips.length > 0

  return (
    <>
      <ShopHero
        totalProducts={PRODUCTS.length}
        filteredCount={filteredProducts.length}
      />

      <section className="py-10 sm:py-14 lg:py-16 bg-cream-soft/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <ShopFilterSidebar
              categories={CATEGORIES}
              categoryCounts={categoryCounts}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
              maxPrice={maxPrice}
              priceCeiling={PRICE_CEILING}
              onChangeMaxPrice={handleMaxPriceChange}
              minRating={minRating}
              onChangeMinRating={handleMinRatingChange}
              flags={flags}
              onToggleFlag={toggleFlag}
              onClearAll={clearAllFilters}
              hasActiveFilters={hasActiveFilters}
              mobileOpen={mobileFiltersOpen}
              onCloseMobile={() => setMobileFiltersOpen(false)}
            />

            <div className="lg:col-span-9 space-y-6">
              <ShopToolbar
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                sortBy={sortBy}
                onSortChange={handleSortChange}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onOpenMobileFilters={() => setMobileFiltersOpen(true)}
                activeFilterCount={activeChips.length}
                categories={CATEGORIES}
                selectedCategory={selectedCategory}
                onSelectCategory={handleSelectCategory}
              />

              {/* Active Filter Chips */}
              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-ink-muted mr-1">
                    Active:
                  </span>
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={chip.onRemove}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-royal/20 text-xs font-semibold text-royal hover:bg-cream transition-colors cursor-pointer"
                    >
                      <span>{chip.label}</span>
                      <X className="h-3 w-3 text-royal/70" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-xs font-semibold text-orange-dark hover:text-royal underline underline-offset-4 ml-1 cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>
              )}

              {/* Results Header */}
              <div className="flex items-center justify-between text-xs sm:text-sm text-ink-muted border-b border-line pb-3">
                <p>
                  Showing{' '}
                  <span className="font-bold text-royal tabular-nums">
                    {displayedProducts.length}
                  </span>{' '}
                  of{' '}
                  <span className="font-bold text-royal tabular-nums">
                    {filteredProducts.length}
                  </span>{' '}
                  result{filteredProducts.length === 1 ? '' : 's'}
                </p>
                {filteredProducts.length > 0 && sortBy !== 'featured' && (
                  <span className="hidden sm:inline text-xs font-medium text-green-dark">
                    Sorted by selection
                  </span>
                )}
              </div>

              {/* Product Listing */}
              {displayedProducts.length > 0 ? (
                <>
                  {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {displayedProducts.map((product, index) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          index={index}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {displayedProducts.map((product, index) => (
                        <ProductListCard
                          key={product.id}
                          product={product}
                          index={index}
                        />
                      ))}
                    </div>
                  )}

                  {/* Load More */}
                  {hasMore && (
                    <div className="pt-6 text-center">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => setVisibleCount((prev) => prev + 6)}
                      >
                        Load More Products ({filteredProducts.length - displayedProducts.length} left)
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl border border-line p-10 sm:p-14 text-center shadow-[var(--shadow-card)]"
                >
                  <div className="mx-auto h-14 w-14 rounded-2xl bg-cream-soft text-royal flex items-center justify-center mb-4">
                    <SearchX className="h-7 w-7" />
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-royal">
                    No matching stationery found
                  </h2>
                  <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
                    Try adjusting your price range, clearing one of the active filters,
                    or searching for another keyword like &ldquo;notebook&rdquo; or &ldquo;watercolor&rdquo;.
                  </p>
                  <Button
                    variant="primary"
                    size="md"
                    className="mt-6"
                    onClick={clearAllFilters}
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset All Filters
                  </Button>
                </motion.div>
              )}

              {/* Subtle Promo Callout */}
              <div className="mt-12 rounded-2xl bg-royal text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[var(--shadow-card)]">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-orange">
                    <Tag className="h-3.5 w-3.5" />
                    Back to School Bundles
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    Looking for complete classroom value packs?
                  </h2>
                  <p className="text-sm text-white/75">
                    Save up to 30% on matched notebooks, highlighters, pens, and totes.
                  </p>
                </div>
                <Button to="/offers" variant="orange" size="md" className="shrink-0 self-start sm:self-auto">
                  View Offers
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
