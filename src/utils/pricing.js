export const PROMO_STORAGE_KEY = 'krishna_stationery_promo'

export function readStoredPromo() {
  try {
    return window.localStorage.getItem(PROMO_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

export function writeStoredPromo(code) {
  try {
    if (code) {
      window.localStorage.setItem(PROMO_STORAGE_KEY, code)
    } else {
      window.localStorage.removeItem(PROMO_STORAGE_KEY)
    }
  } catch {
    // ignore storage errors
  }
}

export function calculateOrderSummary(cartItems, rawPromoCode = '') {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const code = rawPromoCode.trim().toUpperCase()

  let discount = 0
  let appliedPromo = ''
  let promoMessage = ''
  let promoError = ''

  if (code) {
    if (code === 'SCHOOL10') {
      discount = Math.round(subtotal * 0.1)
      appliedPromo = code
      promoMessage = '10% extra student discount applied'
    } else if (code === 'DESK150') {
      if (subtotal >= 1199) {
        discount = 150
        appliedPromo = code
        promoMessage = 'Flat ₹150 desk refresh discount applied'
      } else {
        promoError = `Add ₹${1199 - subtotal} more to use DESK150 (min. ₹1,199).`
      }
    } else if (code === 'ARTLOVE15') {
      const artSubtotal = cartItems
        .filter((item) => item.category === 'Art & Craft')
        .reduce((sum, item) => sum + item.price * item.quantity, 0)
      if (artSubtotal > 0) {
        discount = Math.round(artSubtotal * 0.15)
        appliedPromo = code
        promoMessage = '15% Art & Craft discount applied'
      } else {
        promoError = 'Add at least one Art & Craft item to apply ARTLOVE15.'
      }
    } else {
      promoError = `Code "${code}" isn't recognized. Try SCHOOL10, DESK150, or ARTLOVE15.`
    }
  }

  const total = Math.max(0, subtotal - discount)

  return {
    subtotal,
    discount,
    appliedPromo,
    promoMessage,
    promoError,
    total,
  }
}

export function getWhatsAppNumber(phone = '') {
  const digits = String(phone).replace(/\D/g, '')
  if (digits.length === 10) return `91${digits}`
  return digits
}

export function buildWhatsAppOrderMessage({
  storeName,
  customer,
  cartItems,
  summary,
}) {
  const itemLines = cartItems.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} — ${item.quantity} × ₹${item.price} = ₹${
        item.price * item.quantity
      }`
  )

  const lines = [
    `Hello ${customer.fullName}! Thank you for your order with ${storeName}.`,
    '',
    '*Your Order Summary:*',
    ...itemLines,
    '',
    `Subtotal: ₹${summary.subtotal}`,
  ]

  if (summary.discount > 0 && summary.appliedPromo) {
    lines.push(`Promo (${summary.appliedPromo}): -₹${summary.discount}`)
  }

  lines.push(
    `*Estimated Total: ₹${summary.total}*`,
    '',
    '*Customer Details:*',
    `Name: ${customer.fullName}`,
    `Phone: ${customer.phone}`,
    `Email: ${customer.email}`,
    `Address: ${customer.address}, ${customer.city}, ${customer.state} - ${customer.pincode}`
  )

  if (customer.notes?.trim()) {
    lines.push(`Note: ${customer.notes.trim()}`)
  }

  lines.push('', `Thank you for shopping with ${storeName}!`)

  return lines.join('\n')
}

export function buildWhatsAppContactMessage({
  storeName,
  name,
  email,
  phone,
  topic,
  message,
}) {
  const lines = [
    `Hello ${storeName}!`,
    '',
    `*Topic:* ${topic}`,
    `*Name:* ${name}`,
    `*Email:* ${email}`,
  ]

  if (phone?.trim()) {
    lines.push(`*Phone:* ${phone.trim()}`)
  }

  lines.push('', '*Message:*', message.trim())

  return lines.join('\n')
}
