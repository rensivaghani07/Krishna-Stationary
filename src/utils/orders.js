export const ORDERS_STORAGE_KEY = 'krishna_stationery_orders'

export function readStoredOrders() {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeStoredOrders(orders) {
  try {
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  } catch {
    // ignore storage errors
  }
}

export function createOrderRecord({
  customer,
  cartItems,
  summary,
  message,
  whatsappUrl,
}) {
  const now = new Date()
  const dateStamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('')
  const rand = String(Math.floor(1000 + Math.random() * 9000))

  return {
    id: `KS-${dateStamp}-${rand}`,
    createdAt: now.toISOString(),
    status: 'Sent on WhatsApp',
    customer: { ...customer },
    items: cartItems.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
    })),
    itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: summary.subtotal,
    discount: summary.discount,
    appliedPromo: summary.appliedPromo || '',
    total: summary.total,
    message,
    whatsappUrl,
  }
}

export function saveOrderRecord(order) {
  const existing = readStoredOrders()
  const next = [order, ...existing]
  writeStoredOrders(next)
  return next
}

export function formatOrderDate(isoString) {
  try {
    const d = new Date(isoString)
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return isoString
  }
}
