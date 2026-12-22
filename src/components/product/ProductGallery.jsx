import { AnimatePresence, motion } from 'framer-motion'
import { Expand, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const BADGE_STYLES = {
  'Best Seller': 'bg-royal text-white',
  'Popular': 'bg-orange text-ink',
  'New': 'bg-green text-white',
  'Student Pick': 'bg-cream text-royal border border-cream-muted',
  'Top Rated': 'bg-royal text-white',
}

export function ProductGallery({ images, productName, badge }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isZoomOpen, setIsZoomOpen] = useState(false)

  const safeIndex = activeIndex < images.length ? activeIndex : 0
  const activeImage = images[safeIndex]

  useEffect(() => {
    if (!isZoomOpen) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsZoomOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isZoomOpen])

  return (
    <div className="space-y-4">
      {/* Main Studio Frame */}
      <div className="relative group rounded-[28px] overflow-hidden bg-cream-soft border border-line shadow-[var(--shadow-card)] aspect-square">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={`${productName} — view ${safeIndex + 1}`}
            initial={{ opacity: 0.25, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {badge && (
          <span
            className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-full shadow-xs ${
              BADGE_STYLES[badge] || 'bg-orange text-ink'
            }`}
          >
            {badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          aria-label="Inspect product image fullscreen"
          className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-white/92 backdrop-blur-xs border border-line text-royal flex items-center justify-center shadow-sm hover:bg-royal hover:text-white transition-colors cursor-pointer"
        >
          <Expand className="h-4 w-4" />
        </button>
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div
          className="grid grid-cols-4 gap-3"
          role="group"
          aria-label="Product gallery thumbnails"
        >
          {images.map((img, idx) => {
            const isActive = idx === safeIndex
            return (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View image ${idx + 1} of ${images.length}`}
                aria-pressed={isActive}
                className={`relative aspect-square rounded-2xl overflow-hidden border-2 bg-cream-soft transition-all cursor-pointer ${
                  isActive
                    ? 'border-royal shadow-sm ring-2 ring-royal/15'
                    : 'border-line opacity-75 hover:opacity-100 hover:border-royal/40'
                }`}
              >
                <img
                  src={img}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            )
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isZoomOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} enlarged image`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsZoomOpen(false)}
              className="absolute inset-0 bg-royal-dark/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20"
            >
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Close enlarged image"
                className="absolute top-3 right-3 z-10 h-10 w-10 rounded-full bg-white/95 text-royal hover:bg-cream flex items-center justify-center shadow-md cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeImage}
                alt={productName}
                className="w-full max-h-[80vh] object-contain bg-cream-soft"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
