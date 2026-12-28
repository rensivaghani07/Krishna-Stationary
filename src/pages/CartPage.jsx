import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { ProductCard } from '../components/common/ProductCard'
import { useStore } from '../context/StoreContext'
import { PRODUCTS } from '../data/products'
import {
  calculateOrderSummary,
  readStoredPromo,
  writeStoredPromo,
} from '../utils/pricing'

export function CartPage() {
  const {
    cartItems,
    cartCount,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
    showToast,
  } = useStore()

  const [promoInput, setPromoInput] = useState(() => readStoredPromo())
  const [appliedCodeInput, setAppliedCodeInput] = useState(() => readStoredPromo())
  const [confirmClear, setConfirmClear] = useState(false)

  const summary = useMemo(
    () => calculateOrderSummary(cartItems, appliedCodeInput, 'standard'),
    [cartItems, appliedCodeInput]
  )

  const suggestedProducts = useMemo(() => {
    const cartIds = new Set(cartItems.map((i) => i.id))
    return PRODUCTS.filter((p) => !cartIds.has(p.id) && p.isBestSeller).slice(0, 4)
  }, [cartItems])

  const handleApplyPromo = (e) => {
    e.preventDefault()
    const clean = promoInput.trim().toUpperCase()
    setAppliedCodeInput(clean)
    const test = calculateOrderSummary(cartItems, clean, 'standard')
    if (test.appliedPromo) {
      writeStoredPromo(test.appliedPromo)
      showToast(`Code "${test.appliedPromo}" applied (preview)`)
    } else if (!clean) {
      writeStoredPromo('')
    }
  }

  const handleRemovePromo = () => {
    setPromoInput('')
    setAppliedCodeInput('')
    writeStoredPromo('')
  }

  const handleQuickApplyPromo = (code) => {
    setPromoInput(code)
    setAppliedCodeInput(code)
    const test = calculateOrderSummary(cartItems, code, 'standard')
    if (test.appliedPromo) {
      writeStoredPromo(test.appliedPromo)
      showToast(`Code "${test.appliedPromo}" applied (preview)`)
    }
  }

  const handleClearCart = () => {
    cartItems.forEach((item) => removeFromCart(item.id))
    handleRemovePromo()
    setConfirmClear(false)
    showToast('Shopping bag cleared', 'info')
  }

  const handleMoveToWishlist = (item) => {
    const fullProduct = PRODUCTS.find((p) => p.id === item.id)
    if (fullProduct && !isWishlisted(fullProduct.id)) {
      toggleWishlist(fullProduct)
    }
    removeFromCart(item.id)
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-soft via-white to-cream/55 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-ink-muted">
              <li>
                <Link to="/" className="hover:text-royal transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" />
              </li>
              <li className="font-semibold text-royal" aria-current="page">
                Shopping Cart
              </li>
            </ol>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-royal">
                Your Shopping Bag
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-ink-muted tabular-nums">
                {cartCount === 0
                  ? 'No items added yet—browse our curated stationery below.'
                  : `${cartCount} item${cartCount === 1 ? '' : 's'} ready for review`}
              </p>
            </motion.div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:text-orange-dark transition-colors self-start sm:self-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 lg:py-16 bg-cream-soft/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {cartItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl bg-white border border-line p-10 sm:p-16 text-center shadow-[var(--shadow-card)] max-w-2xl mx-auto"
            >
              <div className="mx-auto h-16 w-16 rounded-2xl bg-cream-soft text-royal flex items-center justify-center mb-5">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-royal">
                Your bag is currently empty
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                Explore linen notebooks, smooth gel pens, travel watercolors, and
                discounted Back to School bundles to fill your desk.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Button to="/shop" variant="primary" size="lg">
                  Shop All Products
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/offers" variant="outline" size="lg">
                  View Offers
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Cart Items Column */}
              <div className="lg:col-span-8 space-y-5">
                {/* Free Shipping Progress */}
                <div className="rounded-2xl bg-white border border-line p-5 shadow-xs">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="inline-flex items-center gap-2 font-medium text-ink">
                      <Truck className="h-4 w-4 text-green-dark shrink-0" />
                      {summary.freeShippingRemaining > 0 ? (
                        <span>
                          Add{' '}
                          <strong className="text-royal tabular-nums">
                            ₹{summary.freeShippingRemaining}
                          </strong>{' '}
                          more to unlock free standard shipping.
                        </span>
                      ) : (
                        <span className="font-semibold text-green-dark">
                          Free standard shipping unlocked!
                        </span>
                      )}
                    </span>
                    <span className="text-xs font-bold text-royal tabular-nums shrink-0">
                      {summary.shippingProgress}%
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-cream overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${summary.shippingProgress}%` }}
                      transition={{ duration: 0.45 }}
                      className="h-full rounded-full bg-green"
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="rounded-3xl bg-white border border-line divide-y divide-line overflow-hidden shadow-[var(--shadow-card)]">
                  {cartItems.map((item) => (
                    <article
                      key={item.id}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-5"
                    >
                      <Link
                        to={`/product/${item.id}`}
                        className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden bg-cream-soft border border-line shrink-0 block"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-green-dark">
                              {item.category}
                            </span>
                            <Link
                              to={`/product/${item.id}`}
                              className="block font-display text-lg font-semibold text-royal hover:text-royal-light transition-colors leading-snug mt-0.5"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-ink-muted mt-1 tabular-nums">
                              Unit price: ₹{item.price}
                            </p>
                          </div>

                          <span className="text-lg font-bold text-royal tabular-nums shrink-0">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>

                        <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="inline-flex items-center rounded-full border border-line bg-cream-soft/60 p-0.5">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="h-8 w-8 rounded-full flex items-center justify-center text-royal hover:bg-cream transition-colors cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-9 text-center text-sm font-bold text-ink tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="h-8 w-8 rounded-full flex items-center justify-center text-royal hover:bg-cream transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-4 text-xs font-semibold">
                            <button
                              type="button"
                              onClick={() => handleMoveToWishlist(item)}
                              className="inline-flex items-center gap-1 text-ink-muted hover:text-royal transition-colors cursor-pointer"
                            >
                              <Heart className="h-3.5 w-3.5" />
                              Save for later
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="inline-flex items-center gap-1 text-ink-muted hover:text-red-700 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Clear Bag Control */}
                <div className="flex items-center justify-end">
                  {confirmClear ? (
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-line text-xs font-semibold">
                      <span className="text-ink">Clear entire bag?</span>
                      <button
                        type="button"
                        onClick={handleClearCart}
                        className="text-red-700 hover:underline cursor-pointer"
                      >
                        Yes, clear
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="text-ink-muted hover:text-royal cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      className="text-xs font-semibold text-ink-muted hover:text-red-700 transition-colors cursor-pointer"
                    >
                      Clear Shopping Bag
                    </button>
                  )}
                </div>
              </div>

              {/* Sticky Order Summary */}
              <aside className="lg:col-span-4 lg:sticky lg:top-[104px]">
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-royal">
                    Order Summary
                  </h2>

                  {/* Promo Code Form */}
                  <form onSubmit={handleApplyPromo} className="space-y-2.5">
                    <label
                      htmlFor="cart-promo"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal"
                    >
                      <Tag className="h-3.5 w-3.5 text-orange" />
                      Promo Code (Demo)
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="cart-promo"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="SCHOOL10"
                        className="flex-1 min-w-0 h-10 px-3.5 rounded-full bg-cream-soft/45 border border-line text-sm uppercase text-ink placeholder:normal-case focus:outline-none focus:border-royal"
                      />
                      <Button type="submit" variant="outline" size="sm" className="h-10 shrink-0">
                        Apply
                      </Button>
                    </div>

                    {summary.appliedPromo && (
                      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-green/12 text-xs font-semibold text-green-dark">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                          {summary.appliedPromo}: {summary.promoMessage}
                        </span>
                        <button
                          type="button"
                          onClick={handleRemovePromo}
                          aria-label="Remove promo code"
                          className="p-0.5 hover:text-royal cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    {summary.promoError && (
                      <p className="text-xs font-semibold text-red-700" role="alert">
                        {summary.promoError}
                      </p>
                    )}

                    {!summary.appliedPromo && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {['SCHOOL10', 'DESK150', 'ARTLOVE15'].map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => handleQuickApplyPromo(code)}
                            className="px-2.5 py-1 rounded-full bg-cream-soft border border-cream-muted text-[10px] font-bold text-royal hover:bg-cream transition-colors cursor-pointer"
                          >
                            {code}
                          </button>
                        ))}
                      </div>
                    )}
                  </form>

                  {/* Totals Breakdown */}
                  <dl className="pt-4 border-t border-line space-y-3 text-sm tabular-nums">
                    <div className="flex items-center justify-between">
                      <dt className="text-ink-muted">Subtotal ({cartCount} items)</dt>
                      <dd className="font-semibold text-ink">₹{summary.subtotal}</dd>
                    </div>
                    {summary.discount > 0 && (
                      <div className="flex items-center justify-between text-green-dark">
                        <dt>Promo Discount</dt>
                        <dd className="font-bold">-₹{summary.discount}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <dt className="text-ink-muted">Standard Shipping</dt>
                      <dd className="font-semibold text-ink">
                        {summary.shippingFee === 0 ? (
                          <span className="text-green-dark">Free</span>
                        ) : (
                          `₹${summary.shippingFee}`
                        )}
                      </dd>
                    </div>
                    <div className="pt-3 border-t border-line flex items-baseline justify-between">
                      <dt className="font-bold text-royal">Estimated Total</dt>
                      <dd className="font-display text-2xl font-bold text-royal">
                        ₹{summary.total}
                      </dd>
                    </div>
                  </dl>

                  <Button to="/checkout" variant="primary" size="lg" className="w-full">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Button>

                  <p className="text-[11px] text-ink-muted text-center leading-relaxed">
                    Demo preview only: no live payment processing or backend orders are connected.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      {/* Suggested Picks */}
      {suggestedProducts.length > 0 && (
        <section className="py-14 sm:py-16 bg-white border-t border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-green-dark">
                  Complete Your Desk
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-royal mt-1">
                  Popular Picks to Add
                </h2>
              </div>
              <Link
                to="/best-sellers"
                className="text-sm font-semibold text-royal hover:text-orange-dark transition-colors shrink-0"
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {suggestedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
