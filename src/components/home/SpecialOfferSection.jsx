import { motion } from 'framer-motion'
import { ArrowRight, Check, Tag } from 'lucide-react'
import promoBundle from '../../assets/promo-bundle.jpg'
import { Button } from '../common/Button'

const OFFER_POINTS = [
  'Save up to 30% on ready-to-go study kits',
  'Complimentary bookmark set on orders above ₹799',
  'Extra 10% student bundle savings with code SCHOOL10',
]

export function SpecialOfferSection() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-royal text-white shadow-[0_28px_60px_-24px_rgba(36,61,117,0.45)]"
        >
          {/* Subtle decorative blobs */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-green/25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-orange/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-14 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange text-ink text-xs font-bold uppercase tracking-[0.12em]">
                <Tag className="h-3.5 w-3.5" />
                Back to School Sale
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold leading-[1.12] tracking-tight text-white">
                Up to 30% Off Curated Study &amp; Art Bundles
              </h2>

              <p className="text-[15px] sm:text-base text-white/80 leading-relaxed max-w-lg">
                Start the new term prepared with matched spiral notebooks, soft pastel
                highlighters, colored pencils, sticky notes, and reusable canvas totes.
              </p>

              <ul className="space-y-2.5">
                {OFFER_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-cream"
                  >
                    <span className="mt-0.5 h-5 w-5 rounded-full bg-green/25 text-cream flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5 text-orange" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button to="/offers" variant="orange" size="lg">
                  Claim Offer
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/shop" variant="outlineLight" size="lg">
                  Browse All Deals
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 p-5 pt-0 lg:p-8 lg:pl-0">
              <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl aspect-[16/10]">
                <img
                  src={promoBundle}
                  alt="Back to School stationery bundle with royal blue spiral notebooks, pastel highlighters, colored pencils, brass scissors, and canvas tote"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
