import { motion } from 'framer-motion'

export function LoadingSpinner({ label = 'Loading Krishna Stationery...' }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 gap-4"
      role="status"
      aria-live="polite"
    >
      <motion.div
        className="h-11 w-11 rounded-full border-4 border-cream border-t-royal border-r-orange"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
      />
      <p className="text-sm font-medium text-ink-muted">{label}</p>
    </div>
  )
}
