import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Copy,
  Gift,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  Tag,
  Users,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import promoBundle from '../assets/promo-bundle.jpg'
import { CollectionHero } from '../components/collection/CollectionHero'
import { Button } from '../components/common/Button'
import { ProductCard } from '../components/common/ProductCard'
import { SectionHeading } from '../components/common/SectionHeading'
import { useStore } from '../context/StoreContext'
import { PROMO_CODES } from '../data/offers'
import { PRODUCTS } from '../data/products'

const DEAL_TABS = [
  { id: 'all', label: 'All Deals' },
  { id: '20plus', label: '20%+ Off' },
  { id: 'under500', label: 'Under ₹500' },
  { id: 'bundles', label: 'Bundles & Kits' },
]

const TONE_BADGE = {
  royal: 'bg-royal text-cream',
  orange: 'bg-orange text-ink',
  green: 'bg-green text-white',
}

function getDiscountPct(product) {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
}

export function OffersPage() {
  const { addToCart, showToast } = useStore()
  const [activeTier, setActiveTier] = useState('all')
  const [sortBy, setSortBy] = useState('savings')
  const [copiedCode, setCopiedCode] = useState('')

  const discountedProducts = useMemo(
    () => PRODUCTS.filter((p) => p.originalPrice && p.originalPrice > p.price),
    []
  )

  const featuredBundle = useMemo(
    () =>
      PRODUCTS.find((p) => p.id === 'term-ready-mega-bundle') ||
      discountedProducts[0],
    [discountedProducts]
  )

  const maxDiscountPct = useMemo(
    () => Math.max(...discountedProducts.map(getDiscountPct), 30),
    [discountedProducts]
  )

  const filteredDeals = useMemo(() => {
    let list = discountedProducts.filter((p) => {
      if (activeTier === '20plus') return getDiscountPct(p) >= 20
      if (activeTier === 'under500') return p.price < 500
      if (activeTier === 'bundles') {
        const hay = `${p.name} ${(p.tags || []).join(' ')}`.toLowerCase()
        return hay.includes('bundle') || hay.includes('kit') || hay.includes('set') || hay.includes('duo')
      }
      return true
    })

    list = [...list]
    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount)
        break
      default:
        list.sort((a, b) => getDiscountPct(b) - getDiscountPct(a))
        break
    }
    return list
  }, [discountedProducts, activeTier, sortBy])

  const handleCopyCode = async (code) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code)
      }
    } catch {
      // Clipboard may be restricted in some preview contexts
    }
    setCopiedCode(code)
    showToast(`Promo code "${code}" copied! (Demo preview)`)
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? '' : prev))
    }, 2200)
  }

  return (
    <>
      <CollectionHero
        breadcrumb="Offers"
        eyebrow="Seasonal Savings"
        title="Special Offers & Back to School Sale"
        subtitle="Honest student-friendly discounts, ready-to-go study bundles, and copyable promo codes across Krishna Stationery favorites."
        statTitle={`Up to ${maxDiscountPct}% Off`}
        statSubtitle={`${discountedProducts.length} active markdowns`}
        accent="orange"
      />

      {/* Featured Mega Bundle */}
      {featuredBundle && (
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[28px] bg-royal text-white shadow-[0_28px_60px_-24px_rgba(36,61,117,0.45)]"
            >
              <div
                className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-green/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 space-y-5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange text-ink text-xs font-bold uppercase tracking-[0.12em]">
                    <Tag className="h-3.5 w-3.5" />
                    Headline Deal &bull; Save {getDiscountPct(featuredBundle)}%
                  </span>

                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-[1.12]">
                    {featuredBundle.name}
                  </h2>

                  <p className="text-[15px] sm:text-base text-white/80 leading-relaxed">
                    {featuredBundle.shortDescription}
                  </p>

                  <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                    <span className="text-3xl sm:text-4xl font-bold text-cream">
                      ₹{featuredBundle.price}
                    </span>
                    <span className="text-lg text-white/55 line-through">
                      ₹{featuredBundle.originalPrice}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-green text-white text-xs font-bold">
                      Save ₹{featuredBundle.originalPrice - featuredBundle.price}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button
                      variant="orange"
                      size="lg"
                      onClick={() => addToCart(featuredBundle)}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Add Bundle to Bag
                    </Button>
                    <Button
                      to={`/product/${featuredBundle.slug}`}
                      variant="outlineLight"
                      size="lg"
                    >
                      Inspect Bundle
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-6 p-5 pt-0 lg:p-8 lg:pl-0">
                  <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl aspect-[16/10]">
                    <img
                      src={promoBundle}
                      alt={featuredBundle.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Copyable Promo Codes */}
      <section className="py-12 sm:py-16 bg-cream-soft border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Extra Savings"
            title="Copy a Promo Code"
            subtitle="Tap any code below to copy it for preview testing during your checkout experience."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROMO_CODES.map((promo, idx) => {
              const isCopied = copiedCode === promo.code
              return (
                <motion.article
                  key={promo.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="flex flex-col rounded-2xl bg-white border border-line p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        TONE_BADGE[promo.tone] || TONE_BADGE.royal
                      }`}
                    >
                      {promo.discount}
                    </span>
                    <span className="text-[11px] font-semibold text-ink-muted">
                      {promo.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-royal">
                    {promo.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                    {promo.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-dashed border-cream-muted flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                        Code
                      </p>
                      <p className="font-mono text-base font-bold text-royal tracking-wider">
                        {promo.code}
                      </p>
                      <p className="text-[11px] text-green-dark font-medium mt-0.5">
                        {promo.minOrder}
                      </p>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => handleCopyCode(promo.code)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
                        isCopied
                          ? 'bg-green text-white border-green'
                          : 'bg-cream-soft text-royal border-cream-muted hover:bg-royal hover:text-white hover:border-royal'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.article>
              )
            })}
          </div>
          <p className="mt-5 text-center text-xs text-ink-muted">
            Demo preview notice: Promo codes are provided for frontend showcase purposes; no live billing engine is connected.
          </p>
        </div>
      </section>

      {/* Discounted Products Grid */}
      <section className="py-14 sm:py-18 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-line">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              {DEAL_TABS.map((tab) => {
                const active = activeTier === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTier(tab.id)}
                    aria-pressed={active}
                    className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap border transition-colors cursor-pointer shrink-0 ${
                      active
                        ? 'bg-royal text-white border-royal shadow-xs'
                        : 'bg-white text-ink-muted border-line hover:border-royal/40 hover:text-royal'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
              <span className="text-xs sm:text-sm text-ink-muted tabular-nums">
                <strong className="text-royal">{filteredDeals.length}</strong> offer
                {filteredDeals.length === 1 ? '' : 's'}
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort offers"
                className="h-10 px-4 rounded-full bg-white border border-line text-xs sm:text-sm font-semibold text-royal focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 cursor-pointer"
              >
                <option value="savings">Biggest Savings</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {filteredDeals.length > 0 ? (
              <motion.div
                key={`${activeTier}-${sortBy}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredDeals.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-cream-soft/60 rounded-3xl border border-line p-10 text-center"
              >
                <p className="font-display text-xl font-semibold text-royal">
                  No deals match this filter right now
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setActiveTier('all')}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Show All Deals
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Deal Perks Strip */}
      <section className="py-12 sm:py-16 bg-cream-soft border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: MessageCircle,
              title: 'Direct WhatsApp Ordering',
              body: 'Send any study bundle or stationery list directly on WhatsApp for quick confirmation.',
            },
            {
              icon: Gift,
              title: 'Complimentary Bookmark Set',
              body: 'Seasonal bonus bookmark pack included with featured student bundles above ₹799.',
            },
            {
              icon: Users,
              title: 'Bulk & School Orders',
              body: 'Ordering for a classroom, club, or office team? Reach out for a custom supply list.',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-line"
              >
                <span className="h-11 w-11 rounded-xl bg-cream flex items-center justify-center text-royal shrink-0">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-royal">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
