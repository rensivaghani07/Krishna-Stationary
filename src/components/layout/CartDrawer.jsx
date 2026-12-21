import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { SITE_INFO } from '../../data/siteData'
import { Button } from '../common/Button'

export function CartDrawer() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore()

  const remainingForFreeShipping = Math.max(
    0,
    SITE_INFO.freeShippingThreshold - cartSubtotal
  )
  const progressPercent = Math.min(
    100,
    Math.round((cartSubtotal / SITE_INFO.freeShippingThreshold) * 100)
  )

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartDrawerOpen(false)}
            className="absolute inset-0 bg-royal-dark/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-line">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-royal" />
                <h2 className="font-display text-xl font-semibold text-royal">
                  Your Bag
                </h2>
                <span className="px-2 py-0.5 text-xs font-bold bg-cream text-royal rounded-full tabular-nums">
                  {cartCount}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsCartDrawerOpen(false)}
                aria-label="Close shopping bag"
                className="p-2 rounded-full bg-cream-soft text-royal hover:bg-cream transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {cartItems.length > 0 && (
              <div className="px-6 py-3 bg-cream-soft border-b border-line">
                <p className="text-xs font-medium text-ink">
                  {remainingForFreeShipping > 0 ? (
                    <>
                      Add <span className="font-bold text-royal">₹{remainingForFreeShipping}</span> more for free shipping.
                    </>
                  ) : (
                    <span className="font-semibold text-green-dark">
                      Free shipping unlocked on this bag.
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full bg-cream rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full bg-green rounded-full"
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="h-16 w-16 rounded-2xl bg-cream-soft flex items-center justify-center text-royal mb-4">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-display text-lg font-semibold text-royal">
                    Your bag is empty
                  </p>
                  <p className="mt-1.5 text-sm text-ink-muted max-w-xs">
                    Explore our notebooks, pens, and creative essentials to fill your desk.
                  </p>
                  <Button
                    to="/shop"
                    variant="primary"
                    size="sm"
                    className="mt-6"
                    onClick={() => setIsCartDrawerOpen(false)}
                  >
                    Browse Stationery
                  </Button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 pb-4 border-b border-line last:border-b-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-xl object-cover bg-cream-soft shrink-0 border border-line"
                    />
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.id}`}
                          onClick={() => setIsCartDrawerOpen(false)}
                          className="text-sm font-semibold text-ink hover:text-royal line-clamp-2 leading-snug"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-ink-muted hover:text-royal cursor-pointer shrink-0"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="text-[11px] font-medium text-green-dark mt-0.5">
                        {item.category}
                      </span>
                      <div className="mt-auto pt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-line rounded-full bg-cream-soft/60">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-royal hover:bg-cream rounded-l-full transition-colors cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-ink tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-royal hover:bg-cream rounded-r-full transition-colors cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-royal tabular-nums">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="px-6 py-5 border-t border-line bg-cream-soft/40 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-ink-muted">Subtotal</span>
                  <span className="text-lg font-bold text-royal tabular-nums">
                    ₹{cartSubtotal}
                  </span>
                </div>
                <p className="text-[11px] text-ink-muted">
                  Demo preview only: no live payment processing is connected.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Button
                    to="/cart"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsCartDrawerOpen(false)}
                  >
                    View Cart
                  </Button>
                  <Button
                    to="/checkout"
                    variant="primary"
                    size="sm"
                    onClick={() => setIsCartDrawerOpen(false)}
                  >
                    Checkout
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
