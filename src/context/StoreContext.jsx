import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const StoreContext = createContext(null)

const CART_KEY = 'krishna_stationery_cart'
const WISHLIST_KEY = 'krishna_stationery_wishlist'

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readStorage(CART_KEY, []))
  const [wishlistIds, setWishlistIds] = useState(() => readStorage(WISHLIST_KEY, []))
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cartItems))
    } catch {
      // ignore storage errors
    }
  }, [cartItems])

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds))
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const showToast = (message, tone = 'success') => {
    setToast({ message, tone, id: Date.now() })
  }

  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity,
        },
      ]
    })
    showToast(`Added "${product.name}" to your bag`)
  }

  const updateCartQuantity = (productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId))
  }

  const toggleWishlist = (product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id)
      if (exists) {
        showToast(`Removed from wishlist`, 'info')
        return prev.filter((id) => id !== product.id)
      }
      showToast(`Saved "${product.name}" to wishlist`)
      return [...prev, product.id]
    })
  }

  const isWishlisted = (productId) => wishlistIds.includes(productId)

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  )

  const value = {
    cartItems,
    cartCount,
    cartSubtotal,
    wishlistIds,
    wishlistCount: wishlistIds.length,
    isSearchOpen,
    setIsSearchOpen,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
    toast,
    showToast,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider')
  }
  return ctx
}
