import {
  ArrowRight,
  CheckCircle2,
  Heart,
  MapPin,
  Package,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../../data/categories'
import { Button } from '../common/Button'
import { ProductCard } from '../common/ProductCard'

const SAMPLE_PREVIEW_ORDERS = [
  {
    id: 'PREVIEW-2401',
    date: 'Sample Preview',
    status: 'Demo Example',
    items: 'Royal Linen A5 Hardcover Notebook + SmoothFlow Set',
    total: 778,
  },
  {
    id: 'PREVIEW-2394',
    date: 'Sample Preview',
    status: 'Demo Example',
    items: 'Atelier 16-Pan Watercolor Tin & Brushes',
    total: 699,
  },
]

export function OverviewPanel({
  profile,
  wishlistProducts,
  cartCount,
  cartSubtotal,
  addressCount,
  onNavigateTab,
}) {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigateTab('wishlist')}
          className="text-left p-5 rounded-2xl bg-cream-soft/75 border border-line hover:border-royal/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="h-9 w-9 rounded-xl bg-white border border-line text-orange flex items-center justify-center">
              <Heart className="h-4.5 w-4.5" />
            </span>
            <ArrowRight className="h-4 w-4 text-ink-muted" />
          </div>
          <p className="font-display text-2xl font-bold text-royal tabular-nums">
            {wishlistProducts.length}
          </p>
          <p className="text-xs font-semibold text-ink-muted mt-0.5">
            Saved in Wishlist
          </p>
        </button>

        <Link
          to="/cart"
          className="p-5 rounded-2xl bg-cream-soft/75 border border-line hover:border-royal/40 transition-colors"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="h-9 w-9 rounded-xl bg-white border border-line text-royal flex items-center justify-center">
              <ShoppingBag className="h-4.5 w-4.5" />
            </span>
            <ArrowRight className="h-4 w-4 text-ink-muted" />
          </div>
          <p className="font-display text-2xl font-bold text-royal tabular-nums">
            {cartCount} {cartCount === 1 ? 'item' : 'items'}
          </p>
          <p className="text-xs font-semibold text-ink-muted mt-0.5 tabular-nums">
            Bag Subtotal: ₹{cartSubtotal}
          </p>
        </Link>

        <button
          type="button"
          onClick={() => onNavigateTab('addresses')}
          className="text-left p-5 rounded-2xl bg-cream-soft/75 border border-line hover:border-royal/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="h-9 w-9 rounded-xl bg-white border border-line text-green-dark flex items-center justify-center">
              <MapPin className="h-4.5 w-4.5" />
            </span>
            <ArrowRight className="h-4 w-4 text-ink-muted" />
          </div>
          <p className="font-display text-2xl font-bold text-royal tabular-nums">
            {addressCount}
          </p>
          <p className="text-xs font-semibold text-ink-muted mt-0.5">
            Saved Addresses
          </p>
        </button>
      </div>

      {/* Account Snapshot */}
      <div className="rounded-2xl bg-white border border-line p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
          <h2 className="font-display text-xl font-semibold text-royal">
            Account Snapshot
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('profile')}
            className="text-xs font-bold text-royal hover:text-orange-dark underline underline-offset-4 cursor-pointer"
          >
            Edit Profile
          </button>
        </div>
        <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Display Name
            </dt>
            <dd className="mt-1 font-semibold text-ink">{profile.name}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Email
            </dt>
            <dd className="mt-1 text-ink break-all">{profile.email}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Phone
            </dt>
            <dd className="mt-1 text-ink">{profile.phone || 'Not added yet'}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              Favorite Aisle
            </dt>
            <dd className="mt-1 text-ink">{profile.preferredCategory}</dd>
          </div>
        </dl>
      </div>

      {/* Quick Wishlist Preview */}
      <div className="rounded-2xl bg-white border border-line p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-royal">
            Saved Favorites
          </h2>
          {wishlistProducts.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigateTab('wishlist')}
              className="inline-flex items-center gap-1 text-xs font-bold text-royal hover:text-orange-dark cursor-pointer"
            >
              View All ({wishlistProducts.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {wishlistProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {wishlistProducts.slice(0, 2).map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-cream-soft/60 border border-dashed border-cream-muted p-6 text-center">
            <p className="text-sm font-semibold text-royal">
              No favorites saved yet
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Tap the heart icon on any notebook, pen, or art kit to keep it handy here.
            </p>
            <Button to="/shop" variant="primary" size="sm" className="mt-4">
              Explore Shop
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export function WishlistPanel({ wishlistProducts }) {
  if (wishlistProducts.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-line p-10 sm:p-14 text-center shadow-[var(--shadow-card)]">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-cream-soft text-orange flex items-center justify-center mb-4">
          <Heart className="h-7 w-7" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-royal">
          Your wishlist is empty
        </h2>
        <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
          Save notebooks, fountain pens, and watercolor kits you love while browsing—they
          stay stored right here in your browser.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button to="/shop" variant="primary" size="md">
            Browse Stationery
          </Button>
          <Button to="/best-sellers" variant="outline" size="md">
            View Best Sellers
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-royal">
            Saved Wishlist
          </h2>
          <p className="text-sm text-ink-muted">
            Tap the heart icon to remove an item, or add favorites straight to your bag.
          </p>
        </div>
        <Button to="/shop" variant="outline" size="sm">
          Keep Browsing
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {wishlistProducts.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx} />
        ))}
      </div>
    </div>
  )
}

export function ProfilePanel({ profile, onSaveProfile }) {
  const [form, setForm] = useState(profile)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setError('Please enter your display name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    onSaveProfile({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    })
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2400)
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-white border border-line p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold text-royal">
          Profile Details
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Saved locally in this browser for preview purposes—no external account server is connected.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="profile-name" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
            Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }))
              if (error) setError('')
            }}
            className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
          />
        </div>

        <div>
          <label htmlFor="profile-email" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
            Email Address
          </label>
          <input
            id="profile-email"
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }))
              if (error) setError('')
            }}
            className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
          />
        </div>

        <div>
          <label htmlFor="profile-phone" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
            Phone Number
          </label>
          <input
            id="profile-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            placeholder="+91 98765 43210"
            className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
          />
        </div>

        <div>
          <label htmlFor="profile-category" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5">
            Favorite Category
          </label>
          <select
            id="profile-category"
            value={form.preferredCategory}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, preferredCategory: e.target.value }))
            }
            className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink font-medium focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15 cursor-pointer"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.title}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p className="text-xs font-semibold text-red-700" role="alert">
          {error}
        </p>
      )}

      {saved && (
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-dark" role="status">
          <CheckCircle2 className="h-4 w-4" />
          Profile updated in local browser storage.
        </p>
      )}

      <div className="pt-2">
        <Button type="submit" variant="primary" size="md">
          Save Changes
        </Button>
      </div>
    </form>
  )
}

export function AddressesPanel({
  addresses,
  onAddAddress,
  onDeleteAddress,
  onSetDefault,
}) {
  const [showForm, setShowForm] = useState(false)
  const [label, setLabel] = useState('Home')
  const [recipient, setRecipient] = useState('')
  const [line, setLine] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')
  const [error, setError] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    if (!recipient.trim() || !line.trim() || !city.trim() || !/^\d{6}$/.test(pincode.trim())) {
      setError('Please enter recipient, address line, city, and a 6-digit pincode.')
      return
    }
    setError('')
    onAddAddress({
      id: `addr-${Date.now()}`,
      label: label.trim() || 'Address',
      recipient: recipient.trim(),
      line: line.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      isDefault: addresses.length === 0,
    })
    setRecipient('')
    setLine('')
    setCity('')
    setPincode('')
    setShowForm(false)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-royal">
            Saved Addresses
          </h2>
          <p className="text-sm text-ink-muted">
            Manage delivery addresses locally for quick demo previews.
          </p>
        </div>
        <Button
          variant={showForm ? 'outline' : 'primary'}
          size="sm"
          onClick={() => setShowForm((prev) => !prev)}
        >
          <Plus className="h-4 w-4" />
          {showForm ? 'Cancel' : 'Add Address'}
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          noValidate
          className="rounded-2xl bg-cream-soft/75 border border-line p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="addr-label" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1">
                Label
              </label>
              <input
                id="addr-label"
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Home / Hostel / Office"
                className="w-full h-10 px-3.5 rounded-xl bg-white border border-line text-sm text-ink focus:outline-none focus:border-royal"
              />
            </div>
            <div>
              <label htmlFor="addr-recipient" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1">
                Recipient Name
              </label>
              <input
                id="addr-recipient"
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Full name"
                className="w-full h-10 px-3.5 rounded-xl bg-white border border-line text-sm text-ink focus:outline-none focus:border-royal"
              />
            </div>
          </div>

          <div>
            <label htmlFor="addr-line" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1">
              Street Address
            </label>
            <input
              id="addr-line"
              type="text"
              value={line}
              onChange={(e) => setLine(e.target.value)}
              placeholder="House/Flat no., road, landmark"
              className="w-full h-10 px-3.5 rounded-xl bg-white border border-line text-sm text-ink focus:outline-none focus:border-royal"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="addr-city" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1">
                City &amp; State
              </label>
              <input
                id="addr-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Surat, Gujarat"
                className="w-full h-10 px-3.5 rounded-xl bg-white border border-line text-sm text-ink focus:outline-none focus:border-royal"
              />
            </div>
            <div>
              <label htmlFor="addr-pin" className="block text-xs font-bold uppercase tracking-wider text-royal mb-1">
                Pincode
              </label>
              <input
                id="addr-pin"
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="395007"
                className="w-full h-10 px-3.5 rounded-xl bg-white border border-line text-sm text-ink focus:outline-none focus:border-royal"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-700" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" variant="primary" size="sm">
            Save Address
          </Button>
        </form>
      )}

      {addresses.length === 0 ? (
        <div className="rounded-2xl bg-white border border-dashed border-cream-muted p-10 text-center">
          <p className="text-sm font-semibold text-royal">No addresses saved yet</p>
          <p className="mt-1 text-xs text-ink-muted">
            Click &ldquo;Add Address&rdquo; above to store a sample delivery address locally.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <article
              key={addr.id}
              className={`rounded-2xl border p-5 flex flex-col ${
                addr.isDefault
                  ? 'bg-cream-soft/65 border-royal ring-1 ring-royal/15'
                  : 'bg-white border-line'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal">
                  <MapPin className="h-3.5 w-3.5 text-orange" />
                  {addr.label}
                </span>
                {addr.isDefault && (
                  <span className="px-2 py-0.5 rounded-full bg-royal text-white text-[10px] font-bold uppercase tracking-wider">
                    Default
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-ink">{addr.recipient}</p>
              <p className="mt-1 text-sm text-ink-muted leading-relaxed">{addr.line}</p>
              <p className="text-sm text-ink-muted">
                {addr.city} — {addr.pincode}
              </p>

              <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-line/70">
                {!addr.isDefault ? (
                  <button
                    type="button"
                    onClick={() => onSetDefault(addr.id)}
                    className="text-xs font-bold text-royal hover:text-orange-dark cursor-pointer"
                  >
                    Set as Default
                  </button>
                ) : (
                  <span className="text-xs font-medium text-green-dark">
                    Primary address
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onDeleteAddress(addr.id)}
                  aria-label={`Remove ${addr.label} address`}
                  className="p-1.5 text-ink-muted hover:text-royal cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export function OrdersDemoPanel() {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-cream-soft border border-cream-muted p-5 flex items-start gap-3">
        <Sparkles className="h-5 w-5 text-orange shrink-0 mt-0.5" />
        <p className="text-sm text-ink leading-relaxed">
          <strong className="text-royal">Frontend preview only:</strong> No live
          backend or payment system is connected, so real orders are not placed or
          tracked here. The cards below illustrate the layout using sample preview data.
        </p>
      </div>

      <div className="space-y-4">
        {SAMPLE_PREVIEW_ORDERS.map((order) => (
          <article
            key={order.id}
            className="rounded-2xl bg-white border border-line p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-royal tabular-nums">
                  <Package className="h-4 w-4 text-orange" />
                  {order.id}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-cream text-[11px] font-bold text-green-dark">
                  {order.status}
                </span>
              </div>
              <p className="text-sm font-medium text-ink">{order.items}</p>
              <p className="text-xs text-ink-muted">{order.date}</p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <span className="text-lg font-bold text-royal tabular-nums">
                ₹{order.total}
              </span>
              <Button to="/shop" variant="outline" size="sm">
                Shop Items
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
