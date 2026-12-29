import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { Button } from '../common/Button'

const TRUST_PERKS = [
  { icon: MessageCircle, title: 'WhatsApp Ordering', subtitle: 'Quick order confirmation' },
  { icon: RotateCcw, title: '7-Day Returns', subtitle: 'Simple hassle-free exchanges' },
  { icon: PackageCheck, title: 'Careful Packing', subtitle: 'Protected corners & nibs' },
  { icon: ShieldCheck, title: 'Quality Checked', subtitle: 'Authentic everyday stationery' },
]

export function ProductInfoPanel({ product, details, onJumpToReviews }) {
  const { addToCart, toggleWishlist, isWishlisted, setIsCartDrawerOpen, showToast } =
    useStore()

  const [selectedVariant, setSelectedVariant] = useState(
    details.variants[0]?.id || ''
  )
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)

  const wishlisted = isWishlisted(product.id)
  const activeVariantObj = details.variants.find((v) => v.id === selectedVariant)

  const savingsAmount =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0
  const savingsPercent =
    savingsAmount > 0
      ? Math.round((savingsAmount / product.originalPrice) * 100)
      : 0

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1800)
  }

  const handleShare = async () => {
    const shareUrl = window.location.href
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl)
        showToast('Product link copied to clipboard')
      } else {
        showToast('Ready to share from your browser address bar', 'info')
      }
    } catch {
      showToast('Ready to share from your browser address bar', 'info')
    }
  }

  return (
    <div className="flex flex-col space-y-6">
      {/* Category & Rating */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/shop?category=${product.categorySlug}`}
          className="inline-flex items-center px-3 py-1 rounded-full bg-cream-soft border border-cream-muted text-xs font-bold uppercase tracking-[0.12em] text-green-dark hover:bg-cream transition-colors"
        >
          {product.category}
        </Link>

        <button
          type="button"
          onClick={onJumpToReviews}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-royal transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.round(product.rating)
                    ? 'text-orange fill-orange'
                    : 'text-line fill-line'
                }`}
              />
            ))}
          </span>
          <span className="tabular-nums font-bold text-royal">{product.rating}</span>
          <span className="text-ink-muted font-normal">
            ({product.reviewsCount} reviews)
          </span>
        </button>
      </div>

      {/* Title & Summary */}
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-royal leading-[1.12] tracking-tight">
          {product.name}
        </h1>
        <p className="mt-3 text-[15px] sm:text-base text-ink-muted leading-relaxed">
          {product.shortDescription}
        </p>
      </div>

      {/* Pricing */}
      <div className="p-4 sm:p-5 rounded-2xl bg-cream-soft/75 border border-line">
        <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
          <span className="text-3xl font-bold text-royal">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-lg text-ink-muted line-through">
              ₹{product.originalPrice}
            </span>
          )}
          {savingsPercent > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-green text-white text-xs font-bold">
              Save {savingsPercent}% (₹{savingsAmount})
            </span>
          )}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-ink-muted">Inclusive of all taxes</span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-green-dark">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {product.inStock ? 'In Stock · Available now' : 'Currently unavailable'}
          </span>
        </div>
      </div>

      {/* Variant Selector */}
      {details.variants.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-royal">
              {details.variantLabel}:{' '}
              <span className="text-ink font-semibold normal-case tracking-normal ml-1">
                {activeVariantObj?.label}
              </span>
            </span>
            <span className="text-[11px] font-medium text-ink-muted tabular-nums">
              SKU: {details.sku}
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {details.variants.map((variant) => {
              const active = variant.id === selectedVariant
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariant(variant.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-white border-royal text-royal shadow-xs ring-2 ring-royal/12'
                      : 'bg-cream-soft/50 border-line text-ink-muted hover:border-royal/40 hover:text-royal'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/10 shrink-0"
                    style={{ backgroundColor: variant.swatch }}
                    aria-hidden="true"
                  />
                  <span>{variant.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Quantity + Actions */}
      <div className="space-y-3 pt-1">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {/* Quantity Stepper */}
          <div
            className="inline-flex items-center justify-between sm:justify-start rounded-full border border-line bg-cream-soft/60 p-1 self-start"
            role="group"
            aria-label="Product quantity"
          >
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="h-10 w-10 rounded-full flex items-center justify-center text-royal hover:bg-cream disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center text-sm font-bold text-ink tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              aria-label="Increase quantity"
              className="h-10 w-10 rounded-full flex items-center justify-center text-royal hover:bg-cream transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <Button
            variant={justAdded ? 'green' : 'primary'}
            size="lg"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1 h-12"
          >
            {justAdded ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Added to Bag
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                Add to Bag — ₹{product.price * quantity}
              </>
            )}
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => toggleWishlist(product)}
            aria-pressed={wishlisted}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
              wishlisted
                ? 'bg-orange text-ink border-orange'
                : 'bg-white text-royal border-line hover:border-royal hover:bg-cream-soft'
            }`}
          >
            <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} />
            {wishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
          </motion.button>

          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full text-sm font-semibold text-royal bg-cream-soft border border-cream-muted hover:bg-cream transition-colors cursor-pointer"
          >
            Open Bag
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Copy product link"
            className="h-11 w-11 rounded-full flex items-center justify-center text-royal bg-white border border-line hover:bg-cream-soft transition-colors cursor-pointer shrink-0"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Trust Grid */}
      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-line">
        {TRUST_PERKS.map((perk) => {
          const Icon = perk.icon
          return (
            <div
              key={perk.title}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-cream-soft/50 border border-line/80"
            >
              <span className="h-8 w-8 rounded-lg bg-white border border-line text-royal flex items-center justify-center shrink-0">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-royal leading-tight">
                  {perk.title}
                </p>
                <p className="text-[11px] text-ink-muted leading-snug mt-0.5">
                  {perk.subtitle}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
