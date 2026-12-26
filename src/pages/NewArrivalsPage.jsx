import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  RotateCcw,
  ShoppingBag,
  Star,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { CollectionFilterBar } from '../components/collection/CollectionFilterBar'
import { CollectionHero } from '../components/collection/CollectionHero'
import { Button } from '../components/common/Button'
import { ProductCard } from '../components/common/ProductCard'
import { useStore } from '../context/StoreContext'
import { CATEGORIES } from '../data/categories'
import { PRODUCTS } from '../data/products'

function sortProducts(items, sortBy) {
  const sorted = [...items]
  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'rating-desc':
      return sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount)
    case 'discount-desc': {
      const pct = (p) =>
        p.originalPrice && p.originalPrice > p.price
          ? (p.originalPrice - p.price) / p.originalPrice
          : 0
      return sorted.sort((a, b) => pct(b) - pct(a))
    }
    default:
      return sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)))
  }
}

export function NewArrivalsPage() {
  const { addToCart } = useStore()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  const newArrivals = useMemo(
    () => PRODUCTS.filter((p) => p.isNewArrival),
    []
  )

  const spotlightProduct = useMemo(
    () =>
      newArrivals.find((p) => p.id === 'four-tone-journal-stack') ||
      newArrivals[0],
    [newArrivals]
  )

  const categoryCounts = useMemo(() => {
    const counts = { all: newArrivals.length }
    for (const p of newArrivals) {
      counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1
    }
    return counts
  }, [newArrivals])

  const filteredProducts = useMemo(() => {
    const list =
      selectedCategory === 'all'
        ? newArrivals
        : newArrivals.filter((p) => p.categorySlug === selectedCategory)
    return sortProducts(list, sortBy)
  }, [newArrivals, selectedCategory, sortBy])

  const spotlightSavings =
    spotlightProduct?.originalPrice && spotlightProduct.originalPrice > spotlightProduct.price
      ? spotlightProduct.originalPrice - spotlightProduct.price
      : 0

  return (
    <>
      <CollectionHero
        breadcrumb="New Arrivals"
        eyebrow="Just Landed"
        title="Fresh Off the Shelf"
        subtitle="Explore our newest notebooks, pastel markers, travel watercolors, and thoughtfully bundled school kits—picked for calm, inspired study desks."
        statTitle={`${newArrivals.length} New Additions`}
        statSubtitle="Updated this season"
        accent="green"
      />

      {/* Featured New Drop Spotlight */}
      {spotlightProduct && (
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border border-cream-muted bg-gradient-to-br from-cream-soft via-white to-cream/50 shadow-[var(--shadow-card)]"
            >
              <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto bg-cream-soft overflow-hidden">
                <img
                  src={spotlightProduct.image}
                  alt={spotlightProduct.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green text-white text-xs font-bold uppercase tracking-wider shadow-xs">
                  Featured Drop
                </span>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-dark">
                    {spotlightProduct.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink tabular-nums">
                    <Star className="h-3.5 w-3.5 text-orange fill-orange" />
                    {spotlightProduct.rating} ({spotlightProduct.reviewsCount})
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-royal leading-tight">
                  {spotlightProduct.name}
                </h2>

                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {spotlightProduct.shortDescription}
                </p>

                <ul className="space-y-2 text-sm text-ink">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green shrink-0" />
                    <span>Coordinated palette designed to mix and match</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green shrink-0" />
                    <span>Gift-ready protective packaging included</span>
                  </li>
                </ul>

                <div className="flex flex-wrap items-baseline gap-2.5 tabular-nums pt-1">
                  <span className="text-2xl sm:text-3xl font-bold text-royal">
                    ₹{spotlightProduct.price}
                  </span>
                  {spotlightProduct.originalPrice && (
                    <span className="text-base text-ink-muted line-through">
                      ₹{spotlightProduct.originalPrice}
                    </span>
                  )}
                  {spotlightSavings > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-cream text-xs font-bold text-green-dark">
                      Save ₹{spotlightSavings}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => addToCart(spotlightProduct)}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag
                  </Button>
                  <Button
                    to={`/product/${spotlightProduct.slug}`}
                    variant="outline"
                    size="md"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Filterable New Arrivals Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-soft/60 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <CollectionFilterBar
            categories={CATEGORIES}
            categoryCounts={categoryCounts}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            resultCount={filteredProducts.length}
          />

          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div
                key={`${selectedCategory}-${sortBy}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-3xl border border-line p-10 text-center"
              >
                <p className="font-display text-xl font-semibold text-royal">
                  No new arrivals in this category yet
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setSelectedCategory('all')}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Show All New Arrivals
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Drop Alerts Callout */}
      <section className="py-12 sm:py-16 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[26px] bg-royal text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[var(--shadow-card)]">
            <div className="max-w-xl space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-orange">
                <Bell className="h-3.5 w-3.5" />
                Never Miss a Drop
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Want first dibs on seasonal stationery launches?
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Explore our full catalog or check out what students and creators are
                loving most in Best Sellers.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to="/best-sellers" variant="orange" size="md">
                View Best Sellers
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/shop" variant="outlineLight" size="md">
                Browse Full Shop
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
