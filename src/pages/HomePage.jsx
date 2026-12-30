import { BestSellersSection } from '../components/home/BestSellersSection'
import { CategoriesSection } from '../components/home/CategoriesSection'
import { HeroSection } from '../components/home/HeroSection'
import { ReviewsSection } from '../components/home/ReviewsSection'
import { SpecialOfferSection } from '../components/home/SpecialOfferSection'
import { WhyChooseUsSection } from '../components/home/WhyChooseUsSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <BestSellersSection />
      <WhyChooseUsSection />
      <SpecialOfferSection />
      <ReviewsSection />
    </>
  )
}
