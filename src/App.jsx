import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { StoreProvider } from './context/StoreContext'
import { CategoriesPage } from './pages/CategoriesPage'
import { ComingSoonPage } from './pages/ComingSoonPage'
import { HomePage } from './pages/HomePage'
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
            <Route path="/about" element={<ComingSoonPage title="About Us" order={4} />} />
            <Route path="/new-arrivals" element={<ComingSoonPage title="New Arrivals" order={5} />} />
            <Route path="/best-sellers" element={<ComingSoonPage title="Best Sellers" order={6} />} />
            <Route path="/offers" element={<ComingSoonPage title="Offers" order={7} />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<ComingSoonPage title="Cart" order={9} />} />
            <Route path="/checkout" element={<ComingSoonPage title="Checkout" order={10} />} />
            <Route path="/contact" element={<ComingSoonPage title="Contact" order={11} />} />
            <Route path="/faq" element={<ComingSoonPage title="FAQ" order={12} />} />
            <Route path="/account" element={<ComingSoonPage title="My Account" order={13} />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </StoreProvider>
    </MotionConfig>
  )
}

export default App
