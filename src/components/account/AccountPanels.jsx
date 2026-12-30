import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../../data/categories";
import { formatOrderDate } from "../../utils/orders";
import { Button } from "../common/Button";
import { ProductCard } from "../common/ProductCard";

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
          onClick={() => onNavigateTab("wishlist")}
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
            {cartCount} {cartCount === 1 ? "item" : "items"}
          </p>
          <p className="text-xs font-semibold text-ink-muted mt-0.5 tabular-nums">
            Bag Subtotal: ₹{cartSubtotal}
          </p>
        </Link>

        <button
          type="button"
          onClick={() => onNavigateTab("addresses")}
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
            onClick={() => onNavigateTab("profile")}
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
            <dd className="mt-1 text-ink">
              {profile.phone || "Not added yet"}
            </dd>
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
              onClick={() => onNavigateTab("wishlist")}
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
              Tap the heart icon on any notebook, pen, or art kit to keep it
              handy here.
            </p>
            <Button to="/shop" variant="primary" size="sm" className="mt-4">
              Explore Shop
            </Button>
          </div>
        )}
      </div>
    </div>
  );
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
          Save notebooks, fountain pens, and watercolor kits you love while
          browsing—they stay stored right here in your browser.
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
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-royal">
            Saved Wishlist
          </h2>
          <p className="text-sm text-ink-muted">
            Tap the heart icon to remove an item, or add favorites straight to
            your bag.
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
  );
}

export function ProfilePanel({ profile, onSaveProfile }) {
  const [form, setForm] = useState(profile);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter your display name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    onSaveProfile({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  };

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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="profile-name"
            className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5"
          >
            Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (error) setError("");
            }}
            className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
          />
        </div>

        <div>
          <label
            htmlFor="profile-email"
            className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5"
          >
            Email Address
          </label>
          <input
            id="profile-email"
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (error) setError("");
            }}
            className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
          />
        </div>

        <div>
          <label
            htmlFor="profile-phone"
            className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5"
          >
            Phone Number
          </label>
          <input
            id="profile-phone"
            type="tel"
            value={form.phone}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, phone: e.target.value }))
            }
            placeholder="+91 98765 43210"
            className="w-full h-11 px-4 rounded-xl bg-cream-soft/40 border border-line text-sm text-ink focus:outline-none focus:border-royal focus:ring-2 focus:ring-royal/15"
          />
        </div>

        <div>
          <label
            htmlFor="profile-category"
            className="block text-xs font-bold uppercase tracking-wider text-royal mb-1.5"
          >
            Favorite Category
          </label>
          <select
            id="profile-category"
            value={form.preferredCategory}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                preferredCategory: e.target.value,
              }))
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
        <p
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-dark"
          role="status"
        >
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
  );
}

export function AddressesPanel({
  addresses,
  onAddAddress,
  onDeleteAddress,
  onSetDefault,
}) {
  const [showForm, setShowForm] = useState(false);
  const [label, setLabel] = useState("Home");
  const [recipient, setRecipient] = useState("");
  const [line, setLine] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [error, setError] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (
      !recipient.trim() ||
      !line.trim() ||
      !city.trim() ||
      !/^\d{6}$/.test(pincode.trim())
    ) {
      setError(
        "Please enter recipient, address line, city, and a 6-digit pincode.",
      );
      return;
    }
    setError("");
    onAddAddress({
      id: `addr-${Date.now()}`,
      label: label.trim() || "Address",
      recipient: recipient.trim(),
      line: line.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      isDefault: addresses.length === 0,
    });
    setRecipient("");
    setLine("");
    setCity("");
    setPincode("");
    setShowForm(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-royal">
            Saved Addresses
          </h2>
          <p className="text-sm text-ink-muted">
            Manage saved addresses locally for quick previews.
          </p>
        </div>
        <Button
          variant={showForm ? "outline" : "primary"}
          size="sm"
          onClick={() => setShowForm((prev) => !prev)}
        >
          <Plus className="h-4 w-4" />
          {showForm ? "Cancel" : "Add Address"}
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
              <label
                htmlFor="addr-label"
                className="block text-xs font-bold uppercase tracking-wider text-royal mb-1"
              >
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
              <label
                htmlFor="addr-recipient"
                className="block text-xs font-bold uppercase tracking-wider text-royal mb-1"
              >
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
            <label
              htmlFor="addr-line"
              className="block text-xs font-bold uppercase tracking-wider text-royal mb-1"
            >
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
              <label
                htmlFor="addr-city"
                className="block text-xs font-bold uppercase tracking-wider text-royal mb-1"
              >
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
              <label
                htmlFor="addr-pin"
                className="block text-xs font-bold uppercase tracking-wider text-royal mb-1"
              >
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
          <p className="text-sm font-semibold text-royal">
            No addresses saved yet
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Click &ldquo;Add Address&rdquo; above to store a saved address
            locally.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <article
              key={addr.id}
              className={`rounded-2xl border p-5 flex flex-col ${
                addr.isDefault
                  ? "bg-cream-soft/65 border-royal ring-1 ring-royal/15"
                  : "bg-white border-line"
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
              <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                {addr.line}
              </p>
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
  );
}

export function OrdersPanel({
  orders,
  onDeleteOrder,
  onReorderItems,
  onCopyOrderMessage,
}) {
  const [expandedId, setExpandedId] = useState(orders[0]?.id || "");
  const [copiedId, setCopiedId] = useState("");

  const handleToggle = (id) => {
    setExpandedId((prev) => (prev === id ? "" : id));
  };

  const handleCopy = async (order) => {
    await onCopyOrderMessage(order.message);
    setCopiedId(order.id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === order.id ? "" : prev));
    }, 2000);
  };

  if (orders.length === 0) {
    return (
      <div className="rounded-3xl bg-white border border-line p-10 sm:p-14 text-center shadow-[var(--shadow-card)]">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-cream-soft text-royal flex items-center justify-center mb-4">
          <Package className="h-7 w-7" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-royal">
          No orders yet
        </h2>
        <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto leading-relaxed">
          When you send an order on WhatsApp from the checkout page, the complete
          order summary and item details will appear here automatically.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button to="/shop" variant="primary" size="md">
            Browse Stationery
          </Button>
          <Button to="/best-sellers" variant="outline" size="md">
            Best Sellers
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold text-royal">
            All Orders ({orders.length})
          </h2>
          <p className="text-sm text-ink-muted">
            Click any order to view itemized products, pricing, and saved contact details.
          </p>
        </div>
        <Button to="/shop" variant="outline" size="sm">
          New Order
        </Button>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const isOpen = expandedId === order.id;
          const isCopied = copiedId === order.id;

          return (
            <article
              key={order.id}
              className="rounded-3xl bg-white border border-line overflow-hidden shadow-[var(--shadow-card)]"
            >
              {/* Summary Header Row */}
              <button
                type="button"
                onClick={() => handleToggle(order.id)}
                aria-expanded={isOpen}
                className="w-full p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-cream-soft/40 transition-colors cursor-pointer"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-royal tabular-nums">
                      <Package className="h-4 w-4 text-orange shrink-0" />
                      {order.id}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-green/15 text-[11px] font-bold text-green-dark">
                      {order.status || "Sent on WhatsApp"}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-muted tabular-nums">
                    {formatOrderDate(order.createdAt)} &bull; {order.itemCount}{" "}
                    item{order.itemCount === 1 ? "" : "s"}
                  </p>
                  <p className="text-sm font-medium text-ink truncate">
                    {order.items.map((i) => `${i.name} (×${i.quantity})`).join(", ")}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <div className="sm:text-right tabular-nums">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                      Total
                    </p>
                    <p className="font-display text-2xl font-bold text-royal leading-tight">
                      ₹{order.total}
                    </p>
                  </div>
                  <span className="h-9 w-9 rounded-full bg-cream-soft text-royal flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </div>
              </button>

              {/* Expanded Full Order Details */}
              {isOpen && (
                <div className="border-t border-line bg-cream-soft/35 p-5 sm:p-6 space-y-6">
                  {/* Items Table */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-royal mb-3">
                      Ordered Items
                    </h3>
                    <div className="rounded-2xl bg-white border border-line divide-y divide-line overflow-hidden">
                      {order.items.map((item) => (
                        <div
                          key={`${order.id}-${item.id}`}
                          className="p-3.5 sm:p-4 flex items-center gap-3.5"
                        >
                          <Link
                            to={`/product/${item.id}`}
                            className="h-14 w-14 rounded-xl overflow-hidden bg-cream-soft border border-line shrink-0 block"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/product/${item.id}`}
                              className="text-sm font-semibold text-royal hover:text-orange-dark transition-colors line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-ink-muted mt-0.5">
                              {item.category}
                            </p>
                            <p className="text-xs font-medium text-ink tabular-nums mt-0.5">
                              ₹{item.price} &times; {item.quantity}
                            </p>
                          </div>
                          <span className="text-sm font-bold text-royal tabular-nums shrink-0">
                            ₹{item.price * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customer Info + Price Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white border border-line p-4 sm:p-5 space-y-2.5 text-sm">
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-royal mb-2">
                        Customer &amp; Address
                      </h3>
                      <p className="flex items-center gap-2 font-semibold text-ink">
                        <User className="h-4 w-4 text-orange shrink-0" />
                        <span>{order.customer?.fullName}</span>
                      </p>
                      <p className="flex items-center gap-2 text-ink-muted">
                        <Phone className="h-4 w-4 text-green-dark shrink-0" />
                        <span>{order.customer?.phone}</span>
                      </p>
                      <p className="flex items-center gap-2 text-ink-muted break-all">
                        <Mail className="h-4 w-4 text-royal shrink-0" />
                        <span>{order.customer?.email}</span>
                      </p>
                      <p className="flex items-start gap-2 text-ink-muted leading-relaxed">
                        <MapPin className="h-4 w-4 text-orange shrink-0 mt-0.5" />
                        <span>
                          {order.customer?.address}, {order.customer?.city},{" "}
                          {order.customer?.state} — {order.customer?.pincode}
                        </span>
                      </p>
                      {order.customer?.notes && (
                        <p className="text-xs text-ink bg-cream-soft rounded-xl px-3 py-2 mt-2">
                          <strong>Note:</strong> {order.customer.notes}
                        </p>
                      )}
                    </div>

                    <div className="rounded-2xl bg-white border border-line p-4 sm:p-5 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-royal mb-3">
                          Amount Summary
                        </h3>
                        <dl className="space-y-2.5 text-sm tabular-nums">
                          <div className="flex justify-between">
                            <dt className="text-ink-muted">Subtotal</dt>
                            <dd className="font-semibold text-ink">
                              ₹{order.subtotal}
                            </dd>
                          </div>
                          {order.discount > 0 && (
                            <div className="flex justify-between text-green-dark">
                              <dt>
                                Promo{" "}
                                {order.appliedPromo
                                  ? `(${order.appliedPromo})`
                                  : "Discount"}
                              </dt>
                              <dd className="font-bold">-₹{order.discount}</dd>
                            </div>
                          )}
                          <div className="pt-2.5 border-t border-line flex items-baseline justify-between">
                            <dt className="font-bold text-royal">Order Total</dt>
                            <dd className="font-display text-2xl font-bold text-royal">
                              ₹{order.total}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line/80">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {order.whatsappUrl && (
                        <Button
                          href={order.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="green"
                          size="sm"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Open WhatsApp
                        </Button>
                      )}
                      {order.message && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopy(order)}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-green-dark" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy Details
                            </>
                          )}
                        </Button>
                      )}
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onReorderItems(order.items)}
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add Items to Bag
                      </Button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteOrder(order.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
