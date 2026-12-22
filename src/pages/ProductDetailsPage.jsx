import { motion } from 'framer-motion'
import { ArrowLeft, ChevronRight, PackageSearch } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { ProductDetailTabs } from '../components/product/ProductDetailTabs'
import { ProductGallery } from '../components/product/ProductGallery'
import { ProductInfoPanel } from '../components/product/ProductInfoPanel'
import { RelatedProductsSection } from '../components/product/RelatedProductsSection'
import { getProductDetails } from '../data/productDetails'
import { PRODUCTS } from '../data/products'

export function ProductDetailsPage() {
  const { slug } = useParams()
  const [activeTab, setActiveTab] = useState('overview')
  const tabsRef = useRef(null)

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug || p.id === slug),
    [slug]
  )

  const details = useMemo(
    () => (product ? getProductDetails(product) : null),
    [product]
  )

  const relatedProducts = useMemo(() => {
    if (!product) return []
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== product.id && p.categorySlug === product.categorySlug
    )
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
    ).sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.rating - a.rating)
    return [...sameCategory, ...others].slice(0, 4)
  }, [product])

  if (!product || !details) {
    return (
      <section className="py-24 sm:py-32 bg-cream-soft/50 border-b border-line">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-white border border-line p-10 shadow-[var(--shadow-card)]"
          >
            <div className="mx-auto h-14 w-14 rounded-2xl bg-cream-soft text-royal flex items-center justify-center mb-4">
              <PackageSearch className="h-7 w-7" />
            </div>
            <h1 className="font-display text-3xl font-semibold text-royal">
              Product Not Found
            </h1>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              We couldn&apos;t find that stationery item. It may have been moved or
              renamed. Explore our complete shop catalog instead.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button to="/shop" variant="primary" size="md">
                <ArrowLeft className="h-4 w-4" />
                Back to Shop
              </Button>
              <Button to="/" variant="outline" size="md">
                Home
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  const handleJumpToReviews = () => {
    setActiveTab('reviews')
    window.setTimeout(() => {
      tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 40)
  }

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="bg-cream-soft/60 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] font-medium text-ink-muted">
              <li>
                <Link to="/" className="hover:text-royal transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" />
              </li>
              <li>
                <Link to="/shop" className="hover:text-royal transition-colors">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" />
              </li>
              <li>
                <Link
                  to={`/shop?category=${product.categorySlug}`}
                  className="hover:text-royal transition-colors"
                >
                  {product.category}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" />
              </li>
              <li
                className="font-semibold text-royal truncate max-w-[220px] sm:max-w-none"
                aria-current="page"
              >
                {product.name}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="py-10 sm:py-14 lg:py-16 bg-gradient-to-b from-white to-cream-soft/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-6 lg:sticky lg:top-[104px]">
              <ProductGallery
                key={`gallery-${product.id}`}
                images={details.gallery}
                productName={product.name}
                badge={product.badge}
              />
            </div>

            <div className="lg:col-span-6">
              <ProductInfoPanel
                key={`info-${product.id}`}
                product={product}
                details={details}
                onJumpToReviews={handleJumpToReviews}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Details Tabs */}
      <ProductDetailTabs
        key={`tabs-${product.id}`}
        product={product}
        details={details}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        sectionRef={tabsRef}
      />

      {/* Related Picks */}
      <RelatedProductsSection products={relatedProducts} />
    </>
  )
}
