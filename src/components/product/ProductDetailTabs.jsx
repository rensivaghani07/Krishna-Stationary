import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, Package, Quote, Send, Star } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../common/Button'

const TABS = [
  { id: 'overview', label: 'Overview & Highlights' },
  { id: 'specs', label: 'Specifications' },
  { id: 'reviews', label: 'Customer Reviews' },
]

export function ProductDetailTabs({
  product,
  details,
  activeTab,
  onChangeTab,
  sectionRef,
}) {
  const [userReviews, setUserReviews] = useState([])
  const [reviewerName, setReviewerName] = useState('')
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [formError, setFormError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const allReviews = [...userReviews, ...details.reviews]
  const totalReviewCount = product.reviewsCount + userReviews.length

  const ratingDistribution = [
    { stars: 5, pct: 84 },
    { stars: 4, pct: 12 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ]

  const handleReviewSubmit = (e) => {
    e.preventDefault()
    if (!reviewerName.trim() || comment.trim().length < 10) {
      setFormError('Please enter your name and a short review (at least 10 characters).')
      return
    }
    setFormError('')
    setUserReviews((prev) => [
      {
        id: `local-${Date.now()}`,
        name: reviewerName.trim(),
        role: 'Customer Review (Demo)',
        location: 'Local Preview',
        rating,
        comment: comment.trim(),
        product: product.name,
      },
      ...prev,
    ])
    setReviewerName('')
    setComment('')
    setRating(5)
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 bg-white border-t border-line scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tab Bar */}
        <div
          role="tablist"
          aria-label="Product information sections"
          className="flex items-center gap-2 sm:gap-6 border-b border-line overflow-x-auto pb-px"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onChangeTab(tab.id)}
                className={`relative px-2 py-3.5 text-sm sm:text-[15px] font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  active ? 'text-royal' : 'text-ink-muted hover:text-royal'
                }`}
              >
                {tab.id === 'reviews' ? `${tab.label} (${totalReviewCount})` : tab.label}
                {active && (
                  <motion.span
                    layoutId="product-detail-tab-indicator"
                    className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full bg-orange"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Tab Panels */}
        <div className="pt-8">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-royal">
                      Crafted for Everyday Focus
                    </h2>
                    <p className="mt-3 text-[15px] text-ink-muted leading-relaxed">
                      {details.overview}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-royal mb-3.5">
                      Key Highlights
                    </h3>
                    <ul className="space-y-3">
                      {details.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm sm:text-[15px] text-ink leading-relaxed"
                        >
                          <span className="mt-0.5 h-5 w-5 rounded-full bg-green/15 text-green-dark flex items-center justify-center shrink-0">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-cream-soft/75 border border-line p-6 space-y-4">
                  <div className="flex items-center gap-2.5 text-royal">
                    <Package className="h-5 w-5 text-orange" />
                    <h3 className="font-display text-lg font-semibold">
                      What&apos;s in the Box
                    </h3>
                  </div>
                  <ul className="space-y-2.5">
                    {details.inTheBox.map((entry) => (
                      <li
                        key={entry}
                        className="flex items-center gap-2.5 text-sm text-ink bg-white rounded-xl border border-line px-4 py-3"
                      >
                        <CheckCircle2 className="h-4 w-4 text-green shrink-0" />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-ink-muted leading-relaxed pt-1">
                    Packed in plastic-minimal protective kraft paper to keep edges,
                    covers, and pen nibs spotless on arrival.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'specs' && (
              <motion.div
                key="specs"
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="max-w-3xl"
              >
                <h2 className="font-display text-2xl font-semibold text-royal mb-5">
                  Product Specifications
                </h2>
                <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-xs">
                  <dl className="divide-y divide-line">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-5 py-3.5 bg-cream-soft/50">
                      <dt className="text-xs font-bold uppercase tracking-wider text-royal">
                        Product Name
                      </dt>
                      <dd className="sm:col-span-2 text-sm text-ink font-medium">
                        {product.name}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-5 py-3.5">
                      <dt className="text-xs font-bold uppercase tracking-wider text-royal">
                        Category
                      </dt>
                      <dd className="sm:col-span-2 text-sm text-ink">
                        {product.category}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-5 py-3.5 bg-cream-soft/50">
                      <dt className="text-xs font-bold uppercase tracking-wider text-royal">
                        SKU Reference
                      </dt>
                      <dd className="sm:col-span-2 text-sm text-ink tabular-nums">
                        {details.sku}
                      </dd>
                    </div>
                    {details.specs.map((spec, idx) => (
                      <div
                        key={spec.label}
                        className={`grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-5 py-3.5 ${
                          idx % 2 === 1 ? 'bg-cream-soft/50' : 'bg-white'
                        }`}
                      >
                        <dt className="text-xs font-bold uppercase tracking-wider text-royal">
                          {spec.label}
                        </dt>
                        <dd className="sm:col-span-2 text-sm text-ink">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div
                key="reviews"
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Rating Summary + Demo Review Form */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="rounded-2xl bg-cream-soft/80 border border-line p-6">
                    <div className="flex items-end gap-3">
                      <span className="font-display text-5xl font-bold text-royal tabular-nums leading-none">
                        {product.rating}
                      </span>
                      <div className="pb-1">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-4 w-4 text-orange fill-orange"
                            />
                          ))}
                        </div>
                        <p className="text-xs text-ink-muted mt-1 tabular-nums">
                          Based on {totalReviewCount} ratings
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2">
                      {ratingDistribution.map((row) => (
                        <div key={row.stars} className="flex items-center gap-2.5 text-xs">
                          <span className="w-8 font-semibold text-ink tabular-nums">
                            {row.stars} ★
                          </span>
                          <div className="flex-1 h-2 rounded-full bg-cream overflow-hidden">
                            <div
                              className="h-full rounded-full bg-orange"
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                          <span className="w-9 text-right text-ink-muted tabular-nums">
                            {row.pct}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Demo Review Form */}
                  <form
                    onSubmit={handleReviewSubmit}
                    noValidate
                    className="rounded-2xl bg-white border border-line p-6 shadow-xs space-y-4"
                  >
                    <h3 className="font-display text-lg font-semibold text-royal">
                      Share Your Thoughts
                    </h3>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                        Your Rating
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setRating(num)}
                            aria-label={`Rate ${num} out of 5 stars`}
                            className="p-1 cursor-pointer"
                          >
                            <Star
                              className={`h-5 w-5 transition-colors ${
                                num <= rating
                                  ? 'text-orange fill-orange'
                                  : 'text-line fill-line'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="review-name" className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="review-name"
                        type="text"
                        value={reviewerName}
                        onChange={(e) => {
                          setReviewerName(e.target.value)
                          if (formError) setFormError('')
                        }}
                        placeholder="e.g. Priya Sharma"
                        className="w-full h-10 px-3.5 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                    </div>

                    <div>
                      <label htmlFor="review-comment" className="block text-xs font-bold uppercase tracking-wider text-ink-muted mb-1.5">
                        Review
                      </label>
                      <textarea
                        id="review-comment"
                        rows={3}
                        value={comment}
                        onChange={(e) => {
                          setComment(e.target.value)
                          if (formError) setFormError('')
                        }}
                        placeholder="What did you enjoy about this product?"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 resize-none"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs font-semibold text-red-700" role="alert">
                        {formError}
                      </p>
                    )}

                    {submitted && (
                      <p className="text-xs font-semibold text-green-dark flex items-center gap-1.5" role="status">
                        <CheckCircle2 className="h-4 w-4" />
                        Added locally (preview only—no backend connected).
                      </p>
                    )}

                    <Button type="submit" variant="primary" size="sm" className="w-full">
                      Post Review
                      <Send className="h-3.5 w-3.5" />
                    </Button>
                    <p className="text-[11px] text-ink-muted">
                      Reviews submitted here appear locally for preview purposes only.
                    </p>
                  </form>
                </div>

                {/* Reviews List */}
                <div className="lg:col-span-8 space-y-4">
                  {allReviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-2xl bg-white border border-line p-5 sm:p-6 shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <div className="flex items-center gap-0.5 mb-1.5">
                            {Array.from({ length: review.rating }).map((_, i) => (
                              <Star
                                key={i}
                                className="h-3.5 w-3.5 text-orange fill-orange"
                              />
                            ))}
                          </div>
                          <p className="text-sm font-bold text-royal">{review.name}</p>
                          <p className="text-xs text-ink-muted">
                            {review.role} &bull; {review.location}
                          </p>
                        </div>
                        <Quote className="h-5 w-5 text-cream-muted shrink-0" aria-hidden="true" />
                      </div>
                      <p className="text-sm text-ink leading-relaxed">
                        &ldquo;{review.comment}&rdquo;
                      </p>
                    </article>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
