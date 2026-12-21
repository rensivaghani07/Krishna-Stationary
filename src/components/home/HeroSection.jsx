import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, CheckCircle2,NotebookPen, Star } from 'lucide-react'
import heroImage from '../../assets/hero-stationery.jpg'
import { Button } from '../common/Button'

const HERO_HIGHLIGHTS = [
  '100+ curated desk essentials',
  'Student-friendly pricing',
  'Trusted by 4,800+ learners',
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream-soft via-white to-cream/55 border-b border-line">
      {/* Subtle geometric background accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-cream/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-green/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-cream-muted shadow-xs"
            >
              <NotebookPen className="h-3.5 w-3.5 text-orange" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-royal">
                Write &bull; Learn &bull; Create
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.55rem] font-semibold text-royal leading-[1.08] tracking-tight"
            >
              Make Every Idea Come to Life!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl"
            >
              Discover premium stationery, creative supplies, and everyday essentials
              at Krishna Stationery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Button to="/shop" variant="primary" size="lg">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/categories" variant="outline" size="lg">
                <BookOpen className="h-4 w-4" />
                Explore Products
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-4 border-t border-line/80"
            >
              {HERO_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-ink"
                >
                  <CheckCircle2 className="h-4 w-4 text-green shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[28px] overflow-hidden border border-cream-muted bg-cream-soft shadow-[0_24px_60px_-20px_rgba(36,61,117,0.22)] aspect-[4/3]">
              <img
                src={heroImage}
                alt="Curated Krishna Stationery desk setup with hardcover notebooks, fountain pen, brass ruler, and cedar pencils"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Single refined floating rating chip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-5 left-6 bg-white/95 backdrop-blur-sm border border-line rounded-2xl px-4 py-3 shadow-[var(--shadow-card-hover)]"
            >
              <div className="h-10 w-10 rounded-xl bg-cream flex items-center justify-center shrink-0">
                <Star className="h-5 w-5 text-orange fill-orange" />
              </div>
              <div>
                <p className="text-sm font-bold text-royal leading-tight tabular-nums">
                  4.9 / 5 Rating
                </p>
                <p className="text-xs text-ink-muted">
                  Loved by students &amp; creators
                </p>
              </div>
            </motion.div>

            {/* Subtle top-right offer tag */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="hidden sm:flex items-center gap-2 absolute top-4 right-4 bg-royal text-white rounded-full px-3.5 py-1.5 shadow-md"
            >
              <span className="h-2 w-2 rounded-full bg-orange" aria-hidden="true" />
              <span className="text-xs font-semibold">Back to School Edit</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
