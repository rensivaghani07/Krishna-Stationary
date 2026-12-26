import { motion } from 'framer-motion'
import { GraduationCap, Truck, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-royal text-white text-xs sm:text-[13px] font-medium"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center gap-3 pr-10">
        <span className="inline-flex items-center gap-1.5 text-orange font-semibold shrink-0">
          <GraduationCap className="h-3.5 w-3.5" />
          Back to School Sale
        </span>
        <span className="hidden sm:inline text-white/40" aria-hidden="true">|</span>
        <span className="truncate text-white/95 inline-flex items-center gap-1.5">
          <Truck className="h-3.5 w-3.5 hidden sm:inline text-cream shrink-0" />
          Up to 30% off student bundles &amp; free shipping above ₹499.
        </span>
        <Link
          to="/offers"
          className="hidden md:inline-flex underline underline-offset-4 decoration-orange text-cream hover:text-orange transition-colors font-semibold shrink-0"
        >
          Shop Offers
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  )
}
