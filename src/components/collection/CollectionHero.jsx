import { motion } from 'framer-motion'
import { Award, ChevronRight, BookPlus } from 'lucide-react'
import { Link } from 'react-router-dom'

export function CollectionHero({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
  accent = 'green',
}) {
  const Icon = accent === 'orange' ? Award : BookPlus
  const iconColor = accent === 'orange' ? 'text-orange' : 'text-green-dark'
  const glowColor = accent === 'orange' ? 'bg-orange/12' : 'bg-green/12'
  
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream-soft via-white to-cream/55 border-b border-line">
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cream/80 blur-3xl"
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute -bottom-24 left-12 h-60 w-60 rounded-full blur-3xl ${glowColor}`}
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
              {breadcrumb}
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
              <Icon className={`h-3.5 w-3.5 ${iconColor}`} />
              {eyebrow}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold text-royal leading-[1.1] tracking-tight">
              {title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              {subtitle}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
