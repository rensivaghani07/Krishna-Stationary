import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info } from 'lucide-react'
import { useStore } from '../../context/StoreContext'

export function Toast() {
  const { toast } = useStore()

  return (
    <div
      className="fixed bottom-5 right-5 z-50 pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-royal text-white shadow-xl border border-white/15 max-w-sm"
          >
            {toast.tone === 'info' ? (
              <Info className="h-4 w-4 text-orange shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-green shrink-0" />
            )}
            <span className="text-sm font-medium">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
