import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  MessageCircle,
  ShoppingBag,
  Tag,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { useStore } from '../context/StoreContext'
import { SITE_INFO } from '../data/siteData'
import { createOrderRecord, saveOrderRecord } from '../utils/orders'
import {
  buildWhatsAppOrderMessage,
  calculateOrderSummary,
  getWhatsAppNumber,
  readStoredPromo,
  writeStoredPromo,
} from '../utils/pricing'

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
  const [promoInput, setPromoInput] = useState(() => readStoredPromo())
  const [appliedPromoInput, setAppliedPromoInput] = useState(() => readStoredPromo())
  const [errors, setErrors] = useState({})
  const [sentOrder, setSentOrder] = useState(null)
  const [copiedMessage, setCopiedMessage] = useState(false)

  const summary = useMemo(
    () => calculateOrderSummary(cartItems, appliedPromoInput),
    [cartItems, appliedPromoInput]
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
    const test = calculateOrderSummary(cartItems, clean)
    if (test.appliedPromo) {
      writeStoredPromo(test.appliedPromo)
      showToast(`Code "${test.appliedPromo}" applied`)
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
    const phoneDigits = form.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      next.phone = 'Please enter a valid 10-digit WhatsApp phone number.'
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

    const customerData = {
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
      notes: form.notes.trim(),
    }

    const message = buildWhatsAppOrderMessage({
      storeName: SITE_INFO.name,
      customer: customerData,
      cartItems,
      summary,
    })

    const customerWhatsAppNumber = getWhatsAppNumber(customerData.phone)
    const whatsappUrl = `https://wa.me/${customerWhatsAppNumber}?text=${encodeURIComponent(
      message
    )}`

    const orderRecord = createOrderRecord({
      customer: customerData,
      cartItems,
      summary,
      message,
      whatsappUrl,
    })
    saveOrderRecord(orderRecord)

    setSentOrder({
      id: orderRecord.id,
      message,
      whatsappUrl,
      fullName: customerData.fullName,
      phone: customerData.phone,
      total: summary.total,
      itemCount: cartCount,
    })

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    showToast(`Opening order summary in WhatsApp (${customerData.phone})`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCopyMessage = async () => {
    if (!sentOrder?.message) return
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(sentOrder.message)
      }
    } catch {
      // Clipboard may be restricted
    }
    setCopiedMessage(true)
    showToast('Order message copied to clipboard')
    window.setTimeout(() => setCopiedMessage(false), 2200)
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
              Your bag is empty
            </h1>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              Add a notebook, pen set, or study bundle to your bag to send an order
              request directly on WhatsApp.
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
                Order on WhatsApp
              </li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-royal">
                Order via WhatsApp
              </h1>
              <p className="mt-1 text-sm text-ink-muted">
                Fill in your contact details to send the itemized order summary directly to the customer&apos;s WhatsApp number.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-bold self-start md:self-auto">
              <span className="px-3 py-1.5 rounded-full bg-cream text-royal">
                1. Bag
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
              <span
                className={`px-3 py-1.5 rounded-full ${
                  sentOrder ? 'bg-cream text-royal' : 'bg-royal text-white'
                }`}
              >
                2. Details
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-ink-muted" />
              <span
                className={`px-3 py-1.5 rounded-full ${
                  sentOrder
                    ? 'bg-green text-white'
                    : 'bg-white border border-line text-ink-muted'
                }`}
              >
                3. WhatsApp
              </span>
            </div>
          </div>

          {/* <div className="mt-5 rounded-2xl bg-green/10 border border-green/25 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-ink">
            <MessageCircle className="h-4.5 w-4.5 text-green-dark shrink-0 mt-0.5" />
            <p>
              <strong className="text-royal">Direct WhatsApp ordering:</strong> We do
              not take online card or UPI payments on this website. Your complete order
              summary opens directly in WhatsApp so our store team can confirm stock
              with you.
            </p>
          </div> */}
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-cream-soft/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sentOrder ? (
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
                  Your Order Is Ready in WhatsApp
                </h2>
                {sentOrder.id && (
                  <p className="inline-block px-3 py-1 rounded-full bg-cream text-xs font-bold text-royal tabular-nums">
                    Order ID: {sentOrder.id}
                  </p>
                )}
                <p className="text-sm text-ink-muted leading-relaxed">
                  We opened a pre-filled WhatsApp chat for the customer number (
                  <strong className="text-ink">{sentOrder.phone}</strong>) and saved
                  this order under{' '}
                  <Link
                    to="/account?tab=orders"
                    className="font-semibold text-royal underline underline-offset-4 hover:text-orange-dark"
                  >
                    My Account &rarr; Orders
                  </Link>
                  .
                </p>
              </div>

              <div className="rounded-2xl bg-cream-soft/75 border border-line p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-royal">
                    Prepared WhatsApp Message
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-royal hover:text-orange-dark cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-dark" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Message
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-ink leading-relaxed">
                  {sentOrder.message}
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  href={sentOrder.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="green"
                  size="lg"
                >
                  <MessageCircle className="h-4 w-4" />
                  Open WhatsApp Chat
                </Button>
                <Button to="/account?tab=orders" variant="primary" size="md">
                  View My Orders
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setSentOrder(null)}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Edit Details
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
                {/* Contact & Address */}
                <div className="rounded-3xl bg-white border border-line p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-5">
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-royal">
                    Contact &amp; Address Details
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
                    <div className="pt-3 border-t border-line flex items-baseline justify-between">
                      <dt className="font-bold text-royal">Estimated Total</dt>
                      <dd className="font-display text-2xl font-bold text-royal">
                        ₹{summary.total}
                      </dd>
                    </div>
                  </dl>

                  <Button type="submit" variant="green" size="lg" className="w-full">
                    <MessageCircle className="h-4.5 w-4.5" />
                    Send Order on WhatsApp
                  </Button>

                  {/* <p className="text-[11px] text-ink-muted text-center leading-relaxed">
                    Opens your formatted order summary directly in WhatsApp ({SITE_INFO.phone}).
                  </p> */}
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
