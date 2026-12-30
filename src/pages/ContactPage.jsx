import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/common/Button'
import { useStore } from '../context/StoreContext'
import { SITE_INFO } from '../data/siteData'
import {
  buildWhatsAppContactMessage,
  getWhatsAppNumber,
} from '../utils/pricing'

const TOPICS = [
  'General Inquiry',
  'Order Help',
  'Bulk & School Orders',
  'Product Recommendation',
  'Feedback & Suggestions',
]

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  topic: TOPICS[0],
  message: '',
}

export function ContactPage() {
  const { showToast } = useStore()
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)
  const [copiedMessage, setCopiedMessage] = useState(false)

  const whatsappNumber = getWhatsAppNumber(SITE_INFO.phone)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (form.phone.trim() && !/^[+\d\s-]{7,16}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.'
    }
    if (form.message.trim().length < 12) {
      next.message = 'Please share a brief message (at least 12 characters).'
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

    const message = buildWhatsAppContactMessage({
      storeName: SITE_INFO.name,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      topic: form.topic,
      message: form.message.trim(),
    })
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`

    setSubmittedData({
      ...form,
      name: form.name.trim(),
      message,
      whatsappUrl,
    })
    setForm(INITIAL_FORM)

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    showToast('Opening your message in WhatsApp chat')
  }

  const handleCopyMessage = async () => {
    if (!submittedData?.message) return
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(submittedData.message)
      }
    } catch {
      // Clipboard may be restricted
    }
    setCopiedMessage(true)
    showToast('Message copied to clipboard')
    window.setTimeout(() => setCopiedMessage(false), 2200)
  }

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_INFO.address)
      }
    } catch {
      // Clipboard may be restricted
    }
    showToast('Store address copied to clipboard')
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-soft via-white to-cream/55 border-b border-line">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cream/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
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
                Contact
              </li>
            </ol>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-white border border-cream-muted text-[11px] font-semibold uppercase tracking-[0.14em] text-royal">
              <MessageSquare className="h-3.5 w-3.5 text-orange" />
              Friendly Support
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold text-royal leading-[1.1] tracking-tight">
              We&apos;d Love to Hear From You
            </h1>
            <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
              Need help picking a fountain pen, organizing a school list, or placing
              a bulk order? Send us a note and we&apos;ll point you in the right direction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Workspace */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-cream-soft/75 border border-line p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-royal">
                Store &amp; Support Details
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="h-10 w-10 rounded-xl bg-white border border-line text-royal flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-orange" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-royal">
                      Visit Our Store
                    </p>
                    <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                      {SITE_INFO.address}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-royal hover:text-orange-dark transition-colors cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy Address
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <span className="h-10 w-10 rounded-xl bg-white border border-line text-royal flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-green-dark" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-royal">
                      Call Us
                    </p>
                    <a
                      href={`tel:${SITE_INFO.phone.replace(/\s+/g, '')}`}
                      className="mt-1 inline-block text-sm font-semibold text-ink hover:text-royal transition-colors"
                    >
                      {SITE_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <span className="h-10 w-10 rounded-xl bg-white border border-line text-royal flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-royal" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-royal">
                      Email Support
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="mt-1 inline-block text-sm font-semibold text-ink hover:text-royal transition-colors break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <span className="h-10 w-10 rounded-xl bg-white border border-line text-royal flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-orange" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-royal">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">{SITE_INFO.hours}</p>
                    <p className="text-xs text-ink-muted mt-0.5">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bulk Orders Highlight */}
            <div className="rounded-2xl bg-royal text-white p-6 space-y-2.5 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2 text-orange text-xs font-bold uppercase tracking-[0.14em]">
                <Users className="h-4 w-4" />
                Schools &amp; Offices
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                Need Custom Bulk Stationery?
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Select &ldquo;Bulk &amp; School Orders&rdquo; in the form and share your
                estimated quantity—we&apos;ll help match notebooks, pens, and art kits.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl bg-white border border-line p-6 sm:p-8 lg:p-10 shadow-[var(--shadow-card)]"
            >
              {submittedData ? (
                <div className="py-4 space-y-5" role="status">
                  <div className="text-center space-y-3">
                    <div className="mx-auto h-14 w-14 rounded-2xl bg-green/15 text-green-dark flex items-center justify-center">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-royal">
                      Message Ready in WhatsApp
                    </h2>
                    <p className="text-sm sm:text-base text-ink-muted max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-royal">{submittedData.name}</strong>!
                      We opened WhatsApp chat with {SITE_INFO.name} ({SITE_INFO.phone}).
                      Press <strong className="text-ink">Send</strong> in WhatsApp to reach us directly.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-cream-soft/75 border border-line p-5">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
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
                      {submittedData.message}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <Button
                      href={submittedData.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="green"
                      size="md"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Open WhatsApp Chat
                    </Button>
                    <Button
                      variant="outline"
                      size="md"
                      onClick={() => setSubmittedData(null)}
                    >
                      Send Another Message
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-royal">
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-sm text-ink-muted">
                      Fields marked with * are required. Validation preview runs locally.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Your name"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Phone (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={form.topic}
                        onChange={(e) => handleChange('topic', e.target.value)}
                        className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink font-medium focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 cursor-pointer"
                      >
                        {TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us what you're looking for, or share your school/order list..."
                      className="w-full px-4 py-3 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-semibold text-red-700" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-[11px] text-ink-muted">
                      Opens your message directly in WhatsApp ({SITE_INFO.phone}).
                    </p>
                    <Button type="submit" variant="green" size="lg">
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Help Strip */}
      <section className="py-12 sm:py-16 bg-cream-soft border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-line flex items-start gap-4">
            <span className="h-10 w-10 rounded-xl bg-cream flex items-center justify-center text-royal shrink-0">
              <MessageCircle className="h-5 w-5 text-green-dark" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-royal">
                WhatsApp Support
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Chat directly with our store team for quick stationery help.
              </p>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-royal hover:text-orange-dark"
              >
                Open WhatsApp <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-line flex items-start gap-4">
            <span className="h-10 w-10 rounded-xl bg-cream flex items-center justify-center text-royal shrink-0">
              <HelpCircle className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-royal">
                Common Questions
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Looking for quick answers on sizing, paper GSM, or care?
              </p>
              <Link
                to="/faq"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-royal hover:text-orange-dark"
              >
                Visit FAQ <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-line flex items-start gap-4">
            <span className="h-10 w-10 rounded-xl bg-cream flex items-center justify-center text-royal shrink-0">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-royal">
                Explore Our Aisles
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Browse notebooks, pens, art supplies, and study kits anytime.
              </p>
              <Link
                to="/shop"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-royal hover:text-orange-dark"
              >
                Open Shop <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
