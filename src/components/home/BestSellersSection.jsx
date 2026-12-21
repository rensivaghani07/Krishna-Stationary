import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '../../data/products'
import { Button } from '../common/Button'
import { ProductCard } from '../common/ProductCard'
import { SectionHeading } from '../common/SectionHeading'

export function BestSellersSection() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8)

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-cream-soft border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Customer Favorites"
            title="Best Selling Products"
            subtitle="Reliable everyday picks loved by students, artists, and stationery enthusiasts across India."
            align="left"
            className="mx-0"
          />
          <Button
            to="/best-sellers"
            variant="outline"
            size="md"
            className="self-start md:self-auto shrink-0"
          >
            View All Best Sellers
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
