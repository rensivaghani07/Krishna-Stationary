import { Outlet } from 'react-router-dom'
import { CartDrawer } from './CartDrawer'
import { Footer } from './Footer'
import { Header } from './Header'
import { ScrollToTop } from './ScrollToTop'
import { SearchOverlay } from './SearchOverlay'
import { Toast } from './Toast'

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-clip">
      <ScrollToTop />
      <Header />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
      <SearchOverlay />
      <CartDrawer />
      <Toast />
    </div>
  )
}
