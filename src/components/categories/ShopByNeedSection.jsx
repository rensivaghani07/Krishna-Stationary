import { motion } from 'framer-motion'
import { ArrowRight, Brush, Feather, Gift, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SHOP_BY_NEED } from '../../data/categories'
import { SectionHeading } from '../common/SectionHeading'

const ICON_MAP = {
  GraduationCap,
  Feather,
  Brush,
  Gift,
}

const TONE_MAP = {
  royal: 'bg-royal text-cream',
  orange: 'bg-orange text-ink',
  green: 'bg-green text-white',
}

export function ShopByNeedSection() {
  return (
    <section className="py-16 sm:py-20 bg-white border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop by Purpose"
          title="Find Supplies for Every Desk"
          subtitle="Not sure where to begin? Start with what you are writing, studying, painting, or gifting."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SHOP_BY_NEED.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Gift
            const toneClass = TONE_MAP[item.tone] || TONE_MAP.royal

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  to={item.to}
                  className="group flex flex-col h-full p-6 rounded-2xl bg-cream-soft/65 border border-line hover:bg-white hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`h-11 w-11 rounded-xl flex items-center justify-center mb-5 shadow-xs ${toneClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-royal leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-royal group-hover:text-orange-dark transition-colors">
                    {item.cta}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
