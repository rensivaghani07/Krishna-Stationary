import { SITE_INFO } from '../data/siteData'

export const PROMO_STORAGE_KEY = 'krishna_stationery_promo'

export const STANDARD_SHIPPING_FEE = 49
export const EXPRESS_SHIPPING_FEE = 99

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

export function calculateOrderSummary(
  cartItems,
  rawPromoCode = '',
  shippingMethod = 'standard'
) {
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

  const freeShippingRemaining = Math.max(
    0,
    SITE_INFO.freeShippingThreshold - subtotal
  )
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / SITE_INFO.freeShippingThreshold) * 100)
  )

  const shippingFee =
    cartItems.length === 0
      ? 0
      : shippingMethod === 'express'
        ? EXPRESS_SHIPPING_FEE
        : freeShippingRemaining === 0
          ? 0
          : STANDARD_SHIPPING_FEE

  const total = Math.max(0, subtotal - discount + shippingFee)

  return {
    subtotal,
    discount,
    appliedPromo,
    promoMessage,
    promoError,
    shippingFee,
    freeShippingRemaining,
    shippingProgress,
    total,
  }
}
