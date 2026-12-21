import { motion } from 'framer-motion'
import {
  BadgePercent,
  Headphones,
  Layers,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import { WHY_CHOOSE_US } from '../../data/siteData'
import { SectionHeading } from '../common/SectionHeading'

const ICON_MAP = {
  ShieldCheck,
  BadgePercent,
  Layers,
  Headphones,
 ShoppingBag ,
}

const ACCENT_MAP = {
  royal: 'bg-royal text-cream',
  orange: 'bg-orange text-ink',
  green: 'bg-green text-white',
}

export function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Krishna Promise"
          title="Why Choose Us"
          subtitle="Five thoughtful commitments that make every notebook, pen, and creative bundle worth bringing home."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || ShoppingBag
            const accentClass = ACCENT_MAP[item.accent] || ACCENT_MAP.royal

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="flex flex-col p-6 rounded-2xl bg-cream-soft/65 border border-line hover:bg-white hover:shadow-[var(--shadow-card-hover)] transition-all duration-300"
              >
                <div
                  className={`h-11 w-11 rounded-xl flex items-center justify-center mb-5 shadow-xs ${accentClass}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-royal leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
