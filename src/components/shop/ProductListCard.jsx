import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'

const BADGE_STYLES = {
  'Best Seller': 'bg-royal text-white',
  'Popular': 'bg-orange text-ink',
  'New': 'bg-green text-white',
  'Student Pick': 'bg-cream text-royal border border-cream-muted',
  'Top Rated': 'bg-royal text-white',
}

export function ProductListCard({ product, index = 0 }) {
  const { cartItems, addToCart, updateCartQuantity, toggleWishlist, isWishlisted } =
    useStore()
  const wishlisted = isWishlisted(product.id)
  const cartQty = cartItems.find((item) => item.id === product.id)?.quantity || 0
  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col sm:flex-row bg-white rounded-2xl border border-line overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow duration-300"
    >
      <div className="relative sm:w-52 aspect-square sm:aspect-auto shrink-0 overflow-hidden bg-cream-soft">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase rounded-full shadow-xs ${
              BADGE_STYLES[product.badge] || 'bg-orange text-ink'
            }`}
          >
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-green-dark">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink tabular-nums">
            <Star className="h-3.5 w-3.5 text-orange fill-orange" />
            {product.rating}
            <span className="text-ink-muted font-normal">({product.reviewsCount})</span>
          </span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-display text-xl font-semibold text-royal hover:text-royal-light transition-colors leading-snug"
        >
          {product.name}
        </Link>

        <p className="mt-2 text-sm text-ink-muted leading-relaxed">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line/70">
          <div className="flex items-baseline gap-2.5 tabular-nums">
            <span className="text-xl font-bold text-royal">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-ink-muted line-through">
                ₹{product.originalPrice}
              </span>
            )}
            {discountPercent > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-cream text-[11px] font-bold text-green-dark">
                Save {discountPercent}%
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              aria-pressed={wishlisted}
              className={`h-10 w-10 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                wishlisted
                  ? 'bg-orange text-ink border-orange'
                  : 'bg-white text-royal border-line hover:bg-cream-soft'
              }`}
            >
              <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
            </motion.button>

            <AnimatePresence mode="wait" initial={false}>
              {cartQty === 0 ? (
                <motion.button
                  key="add-btn"
                  type="button"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.16 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => addToCart(product)}
                  className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-royal text-white text-sm font-semibold hover:bg-royal-dark transition-colors cursor-pointer shrink-0"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </motion.button>
              ) : (
                <motion.div
                  key="qty-stepper"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center h-10 rounded-full bg-royal text-white p-1 shadow-xs shrink-0"
                  role="group"
                  aria-label={`Quantity controls for ${product.name}`}
                >
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    onClick={() => updateCartQuantity(product.id, -1)}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </motion.button>
                  <span
                    className="min-w-[32px] text-center text-sm font-bold tabular-nums select-none"
                    aria-live="polite"
                  >
                    {cartQty}
                  </span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    onClick={() => updateCartQuantity(product.id, 1)}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
