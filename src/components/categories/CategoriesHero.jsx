import { motion } from 'framer-motion'
import { ChevronRight, Layers, SquarePen } from 'lucide-react'
import { Link } from 'react-router-dom'

export function CategoriesHero({ categoryCount, productCount }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream-soft via-white to-cream/60 border-b border-line">
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cream/80 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-12 h-56 w-56 rounded-full bg-green/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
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
              Categories
            </li>
          </ol>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-white border border-cream-muted text-[11px] font-semibold uppercase tracking-[0.14em] text-royal">
              <SquarePen className="h-3.5 w-3.5 text-orange" />
              Curated Aisles
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold text-royal leading-[1.1] tracking-tight">
              Browse by Categories
            </h1>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              Every corner of Krishna Stationery organized neatly—from fountain pens
              and linen notebooks to watercolor palettes and classroom value kits.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 self-start md:self-auto px-4 py-3 rounded-2xl bg-white border border-line shadow-xs shrink-0"
          >
            <div className="h-10 w-10 rounded-xl bg-cream-soft text-royal flex items-center justify-center">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-royal tabular-nums leading-tight">
                {categoryCount} Curated Aisles
              </p>
              <p className="text-xs text-ink-muted tabular-nums">
                {productCount} featured items ready to browse
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
