import { motion } from 'framer-motion'
import {
  ArrowRight,
  Backpack,
  BookOpen,
  Palette,
  PenTool,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const ICON_MAP = {
  BookOpen,
  PenTool,
  Palette,
  Backpack,
}

export function CategoryShowcaseCard({
  category,
  productCount,
  minPrice,
  isSelected,
  onSelect,
  index = 0,
}) {
  const Icon = ICON_MAP[category.icon] || BookOpen

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.48, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col sm:flex-row rounded-[26px] border overflow-hidden transition-all duration-300 ${
        isSelected
          ? 'bg-cream-soft/80 border-royal ring-2 ring-royal/15 shadow-[var(--shadow-card-hover)]'
          : 'bg-white border-line shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5'
      }`}
    >
      {/* Visual Side */}
      <button
        type="button"
        onClick={() => onSelect(category.slug)}
        aria-label={`Preview products in ${category.title}`}
        className="relative sm:w-52 lg:w-56 aspect-[4/3] sm:aspect-auto shrink-0 overflow-hidden bg-cream-soft cursor-pointer text-left"
      >
        <img
          src={category.image}
          alt={category.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-xs text-[11px] font-bold text-royal border border-line tabular-nums shadow-xs">
          {productCount} items
        </span>
      </button>

      {/* Copy Side */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-xl bg-cream flex items-center justify-center text-royal shrink-0">
              <Icon className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-royal leading-tight">
                {category.title}
              </h2>
              {minPrice > 0 && (
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-green-dark mt-0.5 tabular-nums">
                  Starting from ₹{minPrice}
                </p>
              )}
            </div>
          </div>
          {isSelected && (
            <span className="px-2.5 py-1 rounded-full bg-royal text-white text-[10px] font-bold uppercase tracking-wider shrink-0">
              Active
            </span>
          )}
        </div>

        <p className="mt-3 text-sm text-ink-muted leading-relaxed">
          {category.longDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {category.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full bg-white border border-line text-[11px] font-semibold text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSelect(category.slug)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              isSelected
                ? 'bg-royal text-white'
                : 'bg-cream text-royal hover:bg-royal hover:text-white'
            }`}
          >
            {isSelected ? 'Viewing Below' : 'Preview Items'}
          </button>

          <Link
            to={`/shop?category=${category.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-royal hover:text-orange-dark transition-colors"
          >
            Shop All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
