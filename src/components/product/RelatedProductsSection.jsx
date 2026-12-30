import { ArrowRight } from 'lucide-react'
import { Button } from '../common/Button'
import { ProductCard } from '../common/ProductCard'
import { SectionHeading } from '../common/SectionHeading'

export function RelatedProductsSection({ products }) {
  if (!products.length) return null

  return (
    <section className="py-14 sm:py-18 bg-cream-soft border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <SectionHeading
            eyebrow="Pair It With"
            title="You May Also Like"
            subtitle="Thoughtfully matched stationery picks to complete your study desk or gift box."
            align="left"
            className="mx-0"
          />
          <Button
            to="/shop"
            variant="outline"
            size="md"
            className="self-start md:self-auto shrink-0"
          >
            Browse All Products
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((item, idx) => (
            <ProductCard key={item.id} product={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
