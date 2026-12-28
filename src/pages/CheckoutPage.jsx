import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Info,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { useStore } from '../context/StoreContext'
import {
  calculateOrderSummary,
  EXPRESS_SHIPPING_FEE,
  readStoredPromo,
  STANDARD_SHIPPING_FEE,
  writeStoredPromo,
} from '../utils/pricing'

const PAYMENT_PREVIEWS = [
  {
    id: 'upi',
    title: 'UPI / QR (UI Preview)',
    subtitle: 'Display preference only — no payment is triggered',
  },
  {
    id: 'card',
    title: 'Card Payment (UI Preview)',
    subtitle: 'No card details are collected in this demo',
  },
  {
    id: 'cod',
    title: 'Pay on Delivery (UI Preview)',
    subtitle: 'Illustrative option for frontend review',
  },
]

function getPrefill() {
  try {
    const profileRaw = window.localStorage.getItem('krishna_stationery_profile')
    const profile = profileRaw ? JSON.parse(profileRaw) : null
    const addrRaw = window.localStorage.getItem('krishna_stationery_addresses')
    const addresses = addrRaw ? JSON.parse(addrRaw) : []
    const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0] || null
    const [cityPart = '', statePart = ''] = (defaultAddr?.city || '')
      .split(',')
      .map((s) => s.trim())

    return {
      fullName: defaultAddr?.recipient || profile?.name || '',
      email: profile?.email || '',
      phone: profile?.phone || '',
      address: defaultAddr?.line || '',
      city: cityPart,
      state: statePart || 'Gujarat',
      pincode: defaultAddr?.pincode || '',
      notes: '',
    }
  } catch {
    return {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: 'Gujarat',
      pincode: '',
      notes: '',
    }
  }
}

export function CheckoutPage() {
  const { cartItems, cartCount, showToast } = useStore()
  const [form, setForm] = useState(getPrefill)
  const [shippingMethod, setShippingMethod] = useState('standard')
  const [paymentChoice, setPaymentChoice] = useState('upi')
  const [promoInput, setPromoInput] = useState(() => readStoredPromo())
  const [appliedPromoInput, setAppliedPromoInput] = useState(() => readStoredPromo())
  const [errors, setErrors] = useState({})
  const [previewConfirmed, setPreviewConfirmed] = useState(null)

  const summary = useMemo(
    () => calculateOrderSummary(cartItems, appliedPromoInput, shippingMethod),
    [cartItems, appliedPromoInput, shippingMethod]
  )

  const handleField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }))
    }
  }

  const handleApplyPromo = (e) => {
    e.preventDefault()
    const clean = promoInput.trim().toUpperCase()
    setAppliedPromoInput(clean)
    const test = calculateOrderSummary(cartItems, clean, shippingMethod)
    if (test.appliedPromo) {
      writeStoredPromo(test.appliedPromo)
      showToast(`Code "${test.appliedPromo}" applied (preview)`)
    } else if (!clean) {
      writeStoredPromo('')
    }
  }

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Please enter the recipient name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!/^[+\d\s-]{8,16}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.'
    }
    if (form.address.trim().length < 6) {
      next.address = 'Please enter your complete street address.'
    }
    if (!form.city.trim()) next.city = 'Please enter your city.'
    if (!form.state.trim()) next.state = 'Please enter your state.'
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      next.pincode = 'Please enter a valid 6-digit pincode.'
    }
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setPreviewConfirmed({
      ...form,
      shippingMethod,
      paymentChoice,
      total: summary.total,
      itemCount: cartCount,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (cartItems.length === 0) {
    return (
      <section className="py-24 sm:py-32 bg-cream-soft/50 border-b border-line">
        <div className="max-w-lg mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl bg-white border border-line p-10 shadow-[var(--shadow-card)]">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-cream-soft text-royal flex items-center justify-center mb-4">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h1 className="font-display text-3xl font-semibold text-royal">
              Nothing to check out yet
            </h1>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              Add a notebook, pen set, or study bundle to your bag before previewing
              the checkout flow.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button to="/shop" variant="primary" size="md">
                Explore Shop
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/cart" variant="outline" size="md">
                View Cart
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* Hero + Stepper */}
      <section className="bg-gradient-to-br from-cream-soft via-white to-cream/55 border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11">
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
              <li>
                <Link to="/cart" className="hover:text-royal transition-colors">
                  Cart
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-ink-muted/60" />
              </li>
              <li className="font-semibold text-royal" aria-current="page">
                Checkout Preview
              </li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-royal">
                Checkout Preview
              </h1>
              <p className="mt-1 text-sm text-ink-muted">
                Review shipping details and order totals using frontend validation only.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-bold self-start md:self-auto">
              <span className="px-3 py-1.5 rounded-full bg-cream text-royal">
                1. Bag
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
              <span
                className={`px-3 py-1.5 rounded-full ${
                  previewConfirmed
                    ? 'bg-cream text-royal'
                    : 'bg-royal text-white'
                }`}
              >
                2. Details
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
              <span
                className={`px-3 py-1.5 rounded-full ${
                  previewConfirmed
                    ? 'bg-green text-white'
                    : 'bg-white border border-line text-ink-muted'
                }`}
              >
                3. Preview
              </span>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-royal/5 border border-royal/15 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-ink">
            <Info className="h-4.5 w-4.5 text-royal shrink-0 mt-0.5" />
            <p>
              <strong className="text-royal">Demo preview only:</strong> No payment
              gateway or backend server is connected. Submitting this form validates
              your details locally and does <strong>not</strong> place a real order
              or charge any payment.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-cream-soft/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {previewConfirmed ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto rounded-3xl bg-white border border-line p-8 sm:p-10 shadow-[var(--shadow-card)] space-y-6"
              role="status"
            >
              <div className="text-center space-y-3">
                <div className="mx-auto h-14 w-14 rounded-2xl bg-green/15 text-green-dark flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-royal">
                  Checkout Details Validated (Preview Only)
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  No real order has been placed and no payment has been processed. Your
                  shopping bag remains intact so you can keep testing.
                </p>
              </div>

              <div className="rounded-2xl bg-cream-soft/75 border border-line p-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-ink-muted">Recipient</span>
                  <span className="font-semibold text-ink text-right">
                    {previewConfirmed.fullName}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-ink-muted">Contact</span>
                  <span className="text-ink text-right break-all">
                    {previewConfirmed.email} &bull; {previewConfirmed.phone}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-ink-muted">Shipping To</span>
                  <span className="text-ink text-right max-w-xs">
                    {previewConfirmed.address}, {previewConfirmed.city},{' '}
                    {previewConfirmed.state} — {previewConfirmed.pincode}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-ink-muted">Delivery Option</span>
                  <span className="font-semibold text-ink">
                    {previewConfirmed.shippingMethod === 'express'
                      ? 'Express Dispatch (Preview)'
                      : 'Standard Delivery'}
                  </span>
                </div>
                <div className="pt-3 border-t border-line flex justify-between items-baseline">
                  <span className="font-bold text-royal">
                    Preview Total ({previewConfirmed.itemCount} items)
                  </span>
                  <span className="font-display text-2xl font-bold text-royal tabular-nums">
                    ₹{previewConfirmed.total}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setPreviewConfirmed(null)}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Edit Details
                </Button>
                <Button to="/shop" variant="primary" size="md">
                  Continue Browsing
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Form Column */}
              <div className="lg:col-span-7 space-y-6">
                {/* Contact & Shipping */}
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-5">
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-royal">
                    Contact &amp; Delivery Address
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="chk-name" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="chk-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => handleField('fullName', e.target.value)}
                        placeholder="Recipient full name"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-email" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Email *
                      </label>
                      <input
                        id="chk-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleField('email', e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-phone" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="chk-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleField('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="chk-address" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Street Address *
                      </label>
                      <input
                        id="chk-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => handleField('address', e.target.value)}
                        placeholder="House/Flat no., building, street, landmark"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="chk-city" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        City *
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => handleField('city', e.target.value)}
                        placeholder="Surat"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                      {errors.city && (
                        <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="chk-state" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                          State *
                        </label>
                        <input
                          id="chk-state"
                          type="text"
                          value={form.state}
                          onChange={(e) => handleField('state', e.target.value)}
                          placeholder="Gujarat"
                          className="w-full h-11 px-3.5 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                        />
                        {errors.state && (
                          <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                            {errors.state}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="chk-pin" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                          Pincode *
                        </label>
                        <input
                          id="chk-pin"
                          type="text"
                          value={form.pincode}
                          onChange={(e) => handleField('pincode', e.target.value)}
                          placeholder="395007"
                          className="w-full h-11 px-3.5 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink tabular-nums focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                        />
                        {errors.pincode && (
                          <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                            {errors.pincode}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="chk-notes" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Delivery Note (Optional)
                      </label>
                      <input
                        id="chk-notes"
                        type="text"
                        value={form.notes}
                        onChange={(e) => handleField('notes', e.target.value)}
                        placeholder="e.g. Gift wrap request or landmark"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Method */}
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-4">
                  <h2 className="font-display text-xl font-semibold text-royal flex items-center gap-2">
                    <Truck className="h-5 w-5 text-orange" />
                    Delivery Preference
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label
                      className={`p-4 rounded-2xl border cursor-pointer transition-colors ${
                        shippingMethod === 'standard'
                          ? 'border-royal bg-cream-soft/75 ring-1 ring-royal/15'
                          : 'border-line bg-white hover:border-royal/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={shippingMethod === 'standard'}
                            onChange={() => setShippingMethod('standard')}
                            className="accent-royal"
                          />
                          <span className="text-sm font-bold text-royal">
                            Standard Delivery
                          </span>
                        </div>
                        <span className="text-xs font-bold text-green-dark tabular-nums">
                          {summary.freeShippingRemaining === 0
                            ? 'Free'
                            : `₹${STANDARD_SHIPPING_FEE}`}
                        </span>
                      </div>
                      <p className="mt-1.5 pl-6 text-xs text-ink-muted">
                        Free above ₹499 &bull; Estimated 3–5 business days
                      </p>
                    </label>

                    <label
                      className={`p-4 rounded-2xl border cursor-pointer transition-colors ${
                        shippingMethod === 'express'
                          ? 'border-royal bg-cream-soft/75 ring-1 ring-royal/15'
                          : 'border-line bg-white hover:border-royal/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="shippingMethod"
                            checked={shippingMethod === 'express'}
                            onChange={() => setShippingMethod('express')}
                            className="accent-royal"
                          />
                          <span className="text-sm font-bold text-royal">
                            Express Dispatch
                          </span>
                        </div>
                        <span className="text-xs font-bold text-royal tabular-nums">
                          ₹{EXPRESS_SHIPPING_FEE}
                        </span>
                      </div>
                      <p className="mt-1.5 pl-6 text-xs text-ink-muted">
                        Priority packing preview &bull; Estimated 1–2 days
                      </p>
                    </label>
                  </div>
                </div>

                {/* Payment Preview Selector */}
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-semibold text-royal flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-orange" />
                      Payment Method (Preview Only)
                    </h2>
                    <span className="text-[11px] font-semibold text-ink-muted">
                      No payment is processed
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {PAYMENT_PREVIEWS.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-colors ${
                          paymentChoice === opt.id
                            ? 'border-royal bg-cream-soft/75 ring-1 ring-royal/15'
                            : 'border-line bg-white hover:border-royal/40'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentChoice"
                          checked={paymentChoice === opt.id}
                          onChange={() => setPaymentChoice(opt.id)}
                          className="accent-royal mt-1"
                        />
                        <div>
                          <p className="text-sm font-bold text-royal">{opt.title}</p>
                          <p className="text-xs text-ink-muted mt-0.5">{opt.subtitle}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Order Summary */}
              <aside className="lg:col-span-5 lg:sticky lg:top-[104px]">
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-7 shadow-[var(--shadow-card)] space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-semibold text-royal">
                      Order Summary
                    </h2>
                    <Link
                      to="/cart"
                      className="text-xs font-bold text-royal hover:text-orange-dark underline underline-offset-4"
                    >
                      Edit Bag
                    </Link>
                  </div>

                  <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="relative h-14 w-14 rounded-xl overflow-hidden bg-cream-soft border border-line shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-ink truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-ink-muted tabular-nums">
                            Qty: {item.quantity} &times; ₹{item.price}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-royal tabular-nums shrink-0">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Promo input */}
                  <div className="pt-4 border-t border-line space-y-2">
                    <div className="flex gap-2">
                      <div className="relative flex-1 min-w-0">
                        <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-orange pointer-events-none" />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code"
                          aria-label="Checkout promo code"
                          className="w-full h-10 pl-9 pr-3 rounded-full bg-cream-soft/45 border border-line text-sm uppercase text-ink placeholder:normal-case focus:outline-none focus:border-royal"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-10 shrink-0"
                        onClick={handleApplyPromo}
                      >
                        Apply
                      </Button>
                    </div>
                    {summary.appliedPromo && (
                      <p className="text-xs font-semibold text-green-dark">
                        Applied {summary.appliedPromo}: {summary.promoMessage}
                      </p>
                    )}
                    {summary.promoError && (
                      <p className="text-xs font-semibold text-red-700" role="alert">
                        {summary.promoError}
                      </p>
                    )}
                  </div>

                  <dl className="pt-4 border-t border-line space-y-2.5 text-sm tabular-nums">
                    <div className="flex justify-between">
                      <dt className="text-ink-muted">Subtotal</dt>
                      <dd className="font-semibold text-ink">₹{summary.subtotal}</dd>
                    </div>
                    {summary.discount > 0 && (
                      <div className="flex justify-between text-green-dark">
                        <dt>Discount</dt>
                        <dd className="font-bold">-₹{summary.discount}</dd>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <dt className="text-ink-muted">
                        Shipping ({shippingMethod === 'express' ? 'Express' : 'Standard'})
                      </dt>
                      <dd className="font-semibold text-ink">
                        {summary.shippingFee === 0 ? (
                          <span className="text-green-dark">Free</span>
                        ) : (
                          `₹${summary.shippingFee}`
                        )}
                      </dd>
                    </div>
                    <div className="pt-3 border-t border-line flex items-baseline justify-between">
                      <dt className="font-bold text-royal">Estimated Total</dt>
                      <dd className="font-display text-2xl font-bold text-royal">
                        ₹{summary.total}
                      </dd>
                    </div>
                  </dl>

                  <Button type="submit" variant="primary" size="lg" className="w-full">
                    <ShieldCheck className="h-4 w-4" />
                    Validate Order Preview
                  </Button>

                  <p className="text-[11px] text-ink-muted text-center leading-relaxed">
                    This button validates the form locally and shows a preview summary—no payment is taken and no backend order is created.
                  </p>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
