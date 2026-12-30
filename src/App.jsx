import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { StoreProvider } from './context/StoreContext'
import { AboutUsPage } from './pages/AboutUsPage'
import { AccountPage } from './pages/AccountPage'
import { BestSellersPage } from './pages/BestSellersPage'
import { CartPage } from './pages/CartPage'
import { CategoriesPage } from './pages/CategoriesPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { NewArrivalsPage } from './pages/NewArrivalsPage'
import { OffersPage } from './pages/OffersPage'
import { ProductDetailsPage } from './pages/ProductDetailsPage'
import { ShopPage } from './pages/ShopPage'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage />} />
            <Route path="/best-sellers" element={<BestSellersPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<ComingSoonPage title="FAQ" order={12} />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </StoreProvider>
    </MotionConfig>
  )
}

export default App
