import { motion } from 'framer-motion'

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
  className = '',
}) {
  const alignment =
    align === 'left'
      ? 'text-left items-start'
      : align === 'right'
        ? 'text-right items-end'
        : 'text-center items-center mx-auto'

  const titleColor = tone === 'light' ? 'text-white' : 'text-royal'
  const subtitleColor = tone === 'light' ? 'text-white/80' : 'text-ink-muted'
  const eyebrowStyle =
    tone === 'light'
      ? 'bg-white/15 text-cream border-white/25'
      : 'bg-cream text-royal border-cream-muted'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-2xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1 mb-3.5 text-xs font-semibold tracking-[0.14em] uppercase rounded-full border ${eyebrowStyle}`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.15] tracking-tight ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3.5 text-[15px] sm:text-base leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
