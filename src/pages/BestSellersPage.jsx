import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Quote,
  RotateCcw,
  ShoppingBag,
  Star,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CollectionFilterBar } from '../components/collection/CollectionFilterBar'
import { CollectionHero } from '../components/collection/CollectionHero'
import { Button } from '../components/common/Button'
import { ProductCard } from '../components/common/ProductCard'
import { SectionHeading } from '../components/common/SectionHeading'
import { useStore } from '../context/StoreContext'
import { CATEGORIES } from '../data/categories'
import { PRODUCTS } from '../data/products'
import { REVIEWS } from '../data/reviews'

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
      return sorted.sort((a, b) => b.reviewsCount - a.reviewsCount)
  }
}

export function BestSellersPage() {
  const { addToCart } = useStore()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')

  const bestSellers = useMemo(
    () =>
      PRODUCTS.filter((p) => p.isBestSeller).sort(
        (a, b) => b.reviewsCount - a.reviewsCount
      ),
    []
  )

  const topThree = useMemo(() => bestSellers.slice(0, 3), [bestSellers])

  const categoryCounts = useMemo(() => {
    const counts = { all: bestSellers.length }
    for (const p of bestSellers) {
      counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1
    }
    return counts
  }, [bestSellers])

  const filteredProducts = useMemo(() => {
    const list =
      selectedCategory === 'all'
        ? bestSellers
        : bestSellers.filter((p) => p.categorySlug === selectedCategory)
    return sortProducts(list, sortBy)
  }, [bestSellers, selectedCategory, sortBy])

  const avgRating = useMemo(() => {
    if (!bestSellers.length) return '4.9'
    const sum = bestSellers.reduce((acc, p) => acc + p.rating, 0)
    return (sum / bestSellers.length).toFixed(1)
  }, [bestSellers])

  return (
    <>
      <CollectionHero
        breadcrumb="Best Sellers"
        eyebrow="Most Loved Picks"
        title="Customer Favorites & Best Sellers"
        subtitle="The tried-and-tested notebooks, brass fountain pens, highlighters, and art sets our students, parents, and creators keep coming back for."
        statTitle={`${avgRating} / 5 Avg Rating`}
        statSubtitle={`Across ${bestSellers.length} top-rated picks`}
        accent="orange"
      />

      {/* Top 3 Ranked Podium */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Top Ranked"
            title="The Top 3 Desk Icons"
            subtitle="Our most-reviewed stationery pieces—chosen for smooth writing feel, durable builds, and everyday value."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {topThree.map((product, idx) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col rounded-[26px] border border-line bg-cream-soft/55 overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-soft">
                  <Link to={`/product/${product.slug}`} className="block w-full h-full">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </Link>
                  <span
                    className={`absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shadow-xs tabular-nums ${
                      idx === 0
                        ? 'bg-orange text-ink'
                        : 'bg-royal text-white'
                    }`}
                  >
                    <Award className="h-3.5 w-3.5" />
                    #{idx + 1} Best Seller
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-green-dark">
                      {product.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink tabular-nums">
                      <Star className="h-3.5 w-3.5 text-orange fill-orange" />
                      {product.rating} ({product.reviewsCount})
                    </span>
                  </div>

                  <Link
                    to={`/product/${product.slug}`}
                    className="font-display text-xl font-semibold text-royal hover:text-royal-light transition-colors leading-snug"
                  >
                    {product.name}
                  </Link>

                  <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                    {product.shortDescription}
                  </p>

                  <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-xl font-bold text-royal">
                        ₹{product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-ink-muted line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Best Sellers Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-soft border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-dark">
                Full Lineup
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-royal mt-1">
                Browse All Best Sellers
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:text-orange-dark transition-colors"
            >
              See complete catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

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
                  No best sellers in this category
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setSelectedCategory('all')}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Show All Best Sellers
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Customer Praise Strip */}
      <section className="py-14 sm:py-18 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why People Love Them"
            title="Notes From Happy Desks"
            subtitle="Real impressions about our best-selling notebooks, pens, and watercolor kits."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {REVIEWS.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col p-5 rounded-2xl bg-cream-soft/60 border border-line"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 text-orange fill-orange"
                      />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-cream-muted" aria-hidden="true" />
                </div>
                <p className="text-sm text-ink leading-relaxed flex-1">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="mt-4 pt-3 border-t border-line">
                  <p className="text-sm font-bold text-royal">{review.name}</p>
                  <p className="text-xs text-ink-muted">{review.product}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
