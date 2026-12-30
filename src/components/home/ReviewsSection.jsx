import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { REVIEWS } from '../../data/reviews'
import { SectionHeading } from '../common/SectionHeading'

export function ReviewsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream-soft border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Customer Reviews"
          subtitle="Hear from students, parents, teachers, and artists who use Krishna Stationery every day."
        />
        <div className='mt-12 overflow-hidden'>
        <div className="flex w-max gap-6 animate-marquee">
          {[...REVIEWS,...REVIEWS].map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="flex flex-col p-6 rounded-2xl bg-white border border-line shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 shrink-0 w-[300px]"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 text-orange fill-orange"
                    />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-cream-muted" aria-hidden="true" />
              </div>

              <p className="text-sm text-ink leading-relaxed flex-1">
                &ldquo;{review.comment}&rdquo;
              </p>

              <div className="mt-5 pt-4 border-t border-line">
                <p className="text-sm font-bold text-royal">{review.name}</p>
                <p className="text-xs text-ink-muted">
                  {review.role} &bull; {review.location}
                </p>
                <p className="mt-2 inline-block px-2.5 py-1 rounded-full bg-cream-soft text-[11px] font-semibold text-green-dark">
                  {review.product}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}
