import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../../data/categories'
import { SectionHeading } from '../common/SectionHeading'

export function CategoriesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curated Aisles"
          title="Shop by Categories"
          subtitle="Thoughtfully organized stationery collections designed for study desks, art studios, and everyday planning."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                to={`/categories?selected=${category.slug}`}
                className="group flex flex-col h-full rounded-2xl border border-line bg-white overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-square overflow-hidden bg-cream-soft">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[11px] font-bold text-royal tabular-nums border border-line">
                    {category.itemCount} items
                  </span>
                </div>

                <div className="p-5 flex items-start justify-between gap-3 flex-1">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-royal group-hover:text-royal-light transition-colors">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] text-ink-muted leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <span className="h-9 w-9 rounded-full bg-cream-soft text-royal flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-royal group-hover:text-white mt-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
