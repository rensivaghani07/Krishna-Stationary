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

export function ProductCard({ product, index = 0 }) {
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group flex flex-col bg-white rounded-2xl border border-line overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-shadow duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-cream-soft">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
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

        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          className={`absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center border transition-colors duration-200 cursor-pointer shadow-xs ${
            wishlisted
              ? 'bg-orange text-ink border-orange'
              : 'bg-white/90 text-royal border-line hover:bg-cream'
          }`}
        >
          <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
        </motion.button>
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-green-dark">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink tabular-nums">
            <Star className="h-3.5 w-3.5 text-orange fill-orange" />
            {product.rating}
          </span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="font-sans text-[15px] font-semibold text-ink leading-snug line-clamp-2 hover:text-royal transition-colors"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 text-xs text-ink-muted line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-lg font-bold text-royal">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-ink-muted line-through">
                ₹{product.originalPrice}
              </span>
            )}
            {discountPercent > 0 && (
              <span className="text-[11px] font-bold text-green-dark">
                -{discountPercent}%
              </span>
            )}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {cartQty === 0 ? (
              <motion.button
                key="add-btn"
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.16 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => addToCart(product)}
                className="inline-flex items-center justify-center gap-1.5 h-8 px-3.5 rounded-full bg-royal text-white text-xs font-semibold hover:bg-royal-dark transition-colors cursor-pointer shrink-0"
                aria-label={`Add ${product.name} to cart`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Add
              </motion.button>
            ) : (
              <motion.div
                key="qty-stepper"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.16 }}
                className="inline-flex items-center h-8 rounded-full bg-royal text-white p-0.5 shadow-xs shrink-0"
                role="group"
                aria-label={`Quantity controls for ${product.name}`}
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.86 }}
                  onClick={() => updateCartQuantity(product.id, -1)}
                  aria-label={`Decrease quantity of ${product.name}`}
                  className="h-7 w-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </motion.button>
                <span
                  className="min-w-[24px] text-center text-xs font-bold tabular-nums select-none"
                  aria-live="polite"
                >
                  {cartQty}
                </span>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.86 }}
                  onClick={() => updateCartQuantity(product.id, 1)}
                  aria-label={`Increase quantity of ${product.name}`}
                  className="h-7 w-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  )
}
