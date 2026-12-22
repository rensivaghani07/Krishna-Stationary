import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Tag } from 'lucide-react'
import { useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CategoriesHero } from '../components/categories/CategoriesHero'
import { CategoryShowcaseCard } from '../components/categories/CategoryShowcaseCard'
import { ShopByNeedSection } from '../components/categories/ShopByNeedSection'
import { Button } from '../components/common/Button'
import { ProductCard } from '../components/common/ProductCard'
import { CATEGORIES } from '../data/categories'
import { PRODUCTS } from '../data/products'

export function CategoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const previewRef = useRef(null)

  const selectedParam = searchParams.get('selected') || 'all'
  const isValidSlug =
    selectedParam === 'all' || CATEGORIES.some((c) => c.slug === selectedParam)
  const selectedSlug = isValidSlug ? selectedParam : 'all'

  const categoryStats = useMemo(() => {
    const map = {}
    for (const cat of CATEGORIES) {
      const items = PRODUCTS.filter((p) => p.categorySlug === cat.slug)
      map[cat.slug] = {
        count: items.length,
        minPrice: items.length ? Math.min(...items.map((p) => p.price)) : 0,
      }
    }
    return map
  }, [])

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.slug === selectedSlug) || null,
    [selectedSlug]
  )

  const previewProducts = useMemo(() => {
    if (selectedSlug === 'all') return PRODUCTS.slice(0, 8)
    return PRODUCTS.filter((p) => p.categorySlug === selectedSlug)
  }, [selectedSlug])

  const handleSelectCategory = (slug, scrollToPreview = false) => {
    const next = new URLSearchParams()
    if (slug !== 'all') next.set('selected', slug)
    setSearchParams(next, { replace: true })

    if (scrollToPreview && previewRef.current) {
      window.setTimeout(() => {
        previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
    }
  }

  return (
    <>
      <CategoriesHero
        categoryCount={CATEGORIES.length}
        productCount={PRODUCTS.length}
      />

      {/* All Category Cards */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
            {CATEGORIES.map((category, index) => (
              <CategoryShowcaseCard
                key={category.id}
                category={category}
                productCount={categoryStats[category.slug]?.count || 0}
                minPrice={categoryStats[category.slug]?.minPrice || 0}
                isSelected={selectedSlug === category.slug}
                onSelect={(slug) => handleSelectCategory(slug, true)}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Category Product Spotlight */}
      <section
        ref={previewRef}
        className="py-14 sm:py-18 lg:py-20 bg-cream-soft border-t border-line scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-white border border-cream-muted text-[11px] font-semibold uppercase tracking-[0.14em] text-royal">
                {activeCategory ? 'Selected Category' : 'Featured Preview'}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-royal leading-tight">
                {activeCategory ? activeCategory.title : 'Explore All Aisles'}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                {activeCategory
                  ? activeCategory.longDescription
                  : 'Switch between categories below to preview curated highlights, or jump straight into the full Shop page.'}
              </p>
            </div>

            <Button
              to={activeCategory ? `/shop?category=${activeCategory.slug}` : '/shop'}
              variant="primary"
              size="md"
              className="self-start lg:self-auto shrink-0"
            >
              {activeCategory ? `Shop All ${activeCategory.title}` : 'Open Full Shop'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Animated Category Switcher Pills */}
          <div
            className="mt-8 flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
            role="tablist"
            aria-label="Filter category preview"
          >
            {[
              { slug: 'all', title: 'All Highlights', count: PRODUCTS.length },
              ...CATEGORIES.map((c) => ({
                slug: c.slug,
                title: c.title,
                count: categoryStats[c.slug]?.count || 0,
              })),
            ].map((tab) => {
              const active = selectedSlug === tab.slug
              return (
                <button
                  key={tab.slug}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(tab.slug, false)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                    active
                      ? 'bg-royal text-white border-royal shadow-xs'
                      : 'bg-white text-ink-muted border-line hover:border-royal/40 hover:text-royal'
                  }`}
                >
                  <span>{tab.title}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-cream-soft text-royal'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Products Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSlug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {previewProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Shop by Need */}
      <ShopByNeedSection />

      {/* Bottom Offers Callout */}
      <section className="py-12 sm:py-16 bg-cream-soft/55 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[26px] bg-royal text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[var(--shadow-card)]">
            <div className="max-w-xl space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-orange">
                <Tag className="h-3.5 w-3.5" />
                Save Across Categories
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Mix, match &amp; save up to 30% on Back to School kits
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Bundle notebooks, highlighters, pens, and totes in one easy pick—handpacked
                for the new term.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to="/offers" variant="orange" size="md">
                Explore Offers
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/shop" variant="outlineLight" size="md">
                Shop All
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
