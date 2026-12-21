import { motion } from 'framer-motion'
import { ArrowLeft, Clock } from 'lucide-react'
import { Button } from '../components/common/Button'

export function ComingSoonPage({ title, order }) {
  return (
    <section className="py-24 sm:py-32 bg-cream-soft/60 border-b border-line">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-3xl border border-line p-10 shadow-[var(--shadow-card)]"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream text-royal text-xs font-bold uppercase tracking-[0.14em]">
            <Clock className="h-3.5 w-3.5 text-orange" />
            Page {order} &bull; Pending Approval
          </span>
          <h1 className="mt-5 font-display text-3xl sm:text-4xl font-semibold text-royal">
            {title} Page
          </h1>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            This page has not been built yet. In line with the one-page-at-a-time workflow,
            it will be crafted once the Home page is reviewed and approved.
          </p>
          <div className="mt-7">
            <Button to="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" />
              Back to Home Page
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
