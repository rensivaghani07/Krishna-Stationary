import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronRight,
  Heart,
  LayoutDashboard,
  MapPin,
  Package,
  User,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  AddressesPanel,
  OrdersPanel,
  OverviewPanel,
  ProfilePanel,
  WishlistPanel,
} from '../components/account/AccountPanels'
import { useStore } from '../context/StoreContext'
import { PRODUCTS } from '../data/products'
import { readStoredOrders, writeStoredOrders } from '../utils/orders'

const PROFILE_KEY = 'krishna_stationery_profile'
const ADDRESSES_KEY = 'krishna_stationery_addresses'

const DEFAULT_PROFILE = {
  name: 'Guest Shopper',
  email: 'hello@krishnastationery.in',
  phone: '',
  preferredCategory: 'Notebooks & Diaries',
}

const DEFAULT_ADDRESSES = [
  {
    id: 'addr-default-demo',
    label: 'Home',
    recipient: 'Guest Shopper',
    line: '14 Heritage Market Road, Near City Library',
    city: 'Surat, Gujarat',
    pincode: '395007',
    isDefault: true,
  },
]

function readStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const VALID_TABS = new Set(['overview', 'wishlist', 'profile', 'addresses', 'orders'])

export function AccountPage() {
  const { wishlistIds, cartCount, cartSubtotal, addToCart, showToast } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const tabParam = searchParams.get('tab')
  const [activeTab, setActiveTab] = useState(
    tabParam && VALID_TABS.has(tabParam) ? tabParam : 'overview'
  )
  const [profile, setProfile] = useState(() => readStored(PROFILE_KEY, DEFAULT_PROFILE))
  const [addresses, setAddresses] = useState(() =>
    readStored(ADDRESSES_KEY, DEFAULT_ADDRESSES)
  )
  const [orders, setOrders] = useState(() => readStoredOrders())

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId)
    if (tabId === 'orders') {
      setOrders(readStoredOrders())
    }
    const next = new URLSearchParams()
    if (tabId !== 'overview') next.set('tab', tabId)
    setSearchParams(next, { replace: true })
  }

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
    } catch {
      // ignore storage errors
    }
  }, [profile])

  useEffect(() => {
    try {
      window.localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses))
    } catch {
      // ignore storage errors
    }
  }, [addresses])

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  )

  const initials = useMemo(() => {
    const parts = profile.name.trim().split(/\s+/).filter(Boolean)
    return parts.slice(0, 2).map((w) => w[0]?.toUpperCase() || '').join('') || 'KS'
  }, [profile.name])

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      id: 'wishlist',
      label: 'Wishlist',
      icon: Heart,
      badge: wishlistProducts.length,
    },
    { id: 'profile', label: 'Profile', icon: User },
    {
      id: 'addresses',
      label: 'Addresses',
      icon: MapPin,
      badge: addresses.length,
    },
    { id: 'orders', label: 'Orders', icon: Package, badge: orders.length },
  ]

  const handleDeleteOrder = (orderId) => {
    setOrders((prev) => {
      const next = prev.filter((o) => o.id !== orderId)
      writeStoredOrders(next)
      return next
    })
    showToast('Order removed from history', 'info')
  }

  const handleReorderItems = (items) => {
    items.forEach((item) => {
      const fullProduct = PRODUCTS.find((p) => p.id === item.id) || item
      addToCart(fullProduct, item.quantity)
    })
    showToast(`Added ${items.length} item${items.length === 1 ? '' : 's'} to your bag`)
  }

  const handleCopyOrderMessage = async (message) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message)
      }
    } catch {
      // Clipboard may be restricted
    }
    showToast('Order details copied to clipboard')
  }

  const handleSaveProfile = (nextProfile) => {
    setProfile(nextProfile)
    showToast('Profile saved locally')
  }

  const handleAddAddress = (addr) => {
    setAddresses((prev) => [addr, ...prev])
    showToast('Address added locally')
  }

  const handleDeleteAddress = (id) => {
    setAddresses((prev) => {
      const remaining = prev.filter((a) => a.id !== id)
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true }
      }
      return remaining
    })
    showToast('Address removed', 'info')
  }

  const handleSetDefault = (id) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    )
    showToast('Default address updated')
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-soft via-white to-cream/55 border-b border-line">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cream/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-ink-muted">
              <li>
                <Link to="/" className="hover:text-royal transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" />
              </li>
              <li className="font-semibold text-royal" aria-current="page">
                My Account
              </li>
            </ol>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4"
            >
              <span className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-royal text-cream font-display text-xl sm:text-2xl font-bold flex items-center justify-center shadow-sm shrink-0">
                {initials}
              </span>
              <div>
                <h1 className="font-display text-2xl sm:text-4xl font-semibold text-royal leading-tight">
                  Welcome, {profile.name}
                </h1>
                <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                  Manage your saved wishlist, profile details, and preview addresses locally.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section className="py-10 sm:py-14 lg:py-16 bg-cream-soft/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3" aria-label="Account sections">
            <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0 lg:sticky lg:top-[104px] lg:rounded-2xl lg:bg-white lg:border lg:border-line lg:p-3 lg:shadow-[var(--shadow-card)]">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between gap-2.5 px-4 py-2.5 rounded-full lg:rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap border lg:border-0 transition-colors cursor-pointer shrink-0 ${
                      active
                        ? 'bg-royal text-white border-royal shadow-xs'
                        : 'bg-white lg:bg-transparent text-ink-muted border-line hover:bg-cream-soft hover:text-royal'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-cream-soft text-royal'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* Active Panel */}
          <div className="lg:col-span-9 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {activeTab === 'overview' && (
                  <OverviewPanel
                    profile={profile}
                    wishlistProducts={wishlistProducts}
                    cartCount={cartCount}
                    cartSubtotal={cartSubtotal}
                    addressCount={addresses.length}
                    onNavigateTab={handleSelectTab}
                  />
                )}
                {activeTab === 'wishlist' && (
                  <WishlistPanel wishlistProducts={wishlistProducts} />
                )}
                {activeTab === 'profile' && (
                  <ProfilePanel
                    profile={profile}
                    onSaveProfile={handleSaveProfile}
                  />
                )}
                {activeTab === 'addresses' && (
                  <AddressesPanel
                    addresses={addresses}
                    onAddAddress={handleAddAddress}
                    onDeleteAddress={handleDeleteAddress}
                    onSetDefault={handleSetDefault}
                  />
                )}
                {activeTab === 'orders' && (
                  <OrdersPanel
                    orders={orders}
                    onDeleteOrder={handleDeleteOrder}
                    onReorderItems={handleReorderItems}
                    onCopyOrderMessage={handleCopyOrderMessage}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  )
}
