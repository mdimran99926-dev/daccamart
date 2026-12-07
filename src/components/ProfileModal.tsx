import {
  Check,
  Download,
  Heart,
  MapPin,
  Package,
  Pencil,
  Phone,
  RotateCcw,
  ShoppingBag,
  Tag,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { formatBDT } from '../data/products';
import { DeliveryZone, OrderRecord, PaymentMethod, Product } from '../types/store';
import { downloadOrderCashMemo } from '../utils/invoice';
import { ProductVisual } from './GarmentIllustration';

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  zone: DeliveryZone;
  address: string;
  preferredPayment: PaymentMethod;
  memberId: string;
  memberSince: string;
}

export const DEMO_PROFILE: CustomerProfile = {
  name: 'Tanvir Ahmed',
  email: 'tanvir.ahmed@example.com',
  phone: '+880 1712-448821',
  zone: 'inside-dhaka',
  address: 'House 14, Road 6, Dhanmondi, Dhaka-1205',
  preferredPayment: 'cod',
  memberId: 'DM-VIP-408',
  memberSince: 'March 2025',
};

export type ProfileSectionTab = 'all' | 'wishlist' | 'orders';

interface ProfileModalProps {
  profile: CustomerProfile;
  orders: OrderRecord[];
  wishlistProducts: Product[];
  initialTab?: ProfileSectionTab;
  onSaveProfile: (profile: CustomerProfile) => void;
  onTrackOrder: (orderId: string) => void;
  onApplyVoucher: (code: string) => void;
  onRemoveWishlist: (productId: string) => void;
  onAddWishlistItemToBag: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onClose: () => void;
}

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cod: 'Cash on Delivery (COD)',
  bkash: 'bKash Wallet',
  nagad: 'Nagad Wallet',
  card: 'Visa / Mastercard',
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DM';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfileModal({
  profile,
  orders,
  wishlistProducts,
  initialTab = 'all',
  onSaveProfile,
  onTrackOrder,
  onApplyVoucher,
  onRemoveWishlist,
  onAddWishlistItemToBag,
  onViewProduct,
  onClose,
}: ProfileModalProps) {
  const [activeTab, setActiveTab] = useState<ProfileSectionTab>(initialTab);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [zone, setZone] = useState<DeliveryZone>(profile.zone);
  const [address, setAddress] = useState(profile.address);
  const [preferredPayment, setPreferredPayment] = useState<PaymentMethod>(
    profile.preferredPayment
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>(null);

  const totalSpent = orders.reduce((sum, ord) => sum + ord.total, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      name: name.trim() || DEMO_PROFILE.name,
      email: email.trim() || DEMO_PROFILE.email,
      phone: phone.trim() || DEMO_PROFILE.phone,
      zone,
      address: address.trim() || DEMO_PROFILE.address,
      preferredPayment,
    });
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleResetDemo = () => {
    setName(DEMO_PROFILE.name);
    setEmail(DEMO_PROFILE.email);
    setPhone(DEMO_PROFILE.phone);
    setZone(DEMO_PROFILE.zone);
    setAddress(DEMO_PROFILE.address);
    setPreferredPayment(DEMO_PROFILE.preferredPayment);
    onSaveProfile(DEMO_PROFILE);
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Customer profile"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#E5E5E2] bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between border-b border-[#E5E5E2] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-[#52524E]">
            <span className="font-mono font-semibold text-[#141413]">
              {profile.memberId}
            </span>
            <span aria-hidden="true">·</span>
            <span>Member since {profile.memberSince}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F8F9FA] hover:text-[#141413]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          {/* Identity Summary Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E2] pb-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1B365D] font-display text-lg font-bold text-white"
              >
                {getInitials(profile.name)}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-display text-xl font-bold text-[#141413]">
                    {profile.name}
                  </h2>
                  {savedNotice && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F4C3A]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Updated
                    </span>
                  )}
                </div>
                <p className="truncate text-sm text-[#52524E]">
                  {profile.email} · {profile.phone}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#1B365D]">
                  Verified Dhaka Member · Regular Size: L
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center">
              <button
                type="button"
                onClick={() => setEditing((prev) => !prev)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4CE] bg-white px-3 text-xs font-medium text-[#141413] hover:border-[#141413]"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{editing ? 'Cancel Edit' : 'Edit Profile'}</span>
              </button>
            </div>
          </div>

          {/* 4-Column Account Metrics */}
          <div className="grid grid-cols-2 gap-3 tabular-nums sm:grid-cols-4">
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-3.5">
              <span className="block text-[11px] text-[#52524E]">Total Orders</span>
              <span className="mt-1 block font-display text-lg font-bold text-[#141413]">
                {orders.length}
              </span>
            </div>
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-3.5">
              <span className="block text-[11px] text-[#52524E]">Wishlist Saved</span>
              <span className="mt-1 block font-display text-lg font-bold text-[#141413]">
                {wishlistProducts.length}
              </span>
            </div>
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-3.5">
              <span className="block text-[11px] text-[#52524E]">Total Spent</span>
              <span className="mt-1 block font-display text-lg font-bold text-[#141413]">
                {formatBDT(totalSpent)}
              </span>
            </div>
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-3.5">
              <span className="block text-[11px] text-[#52524E]">Delivery Zone</span>
              <span className="mt-1 block font-display text-sm font-bold text-[#141413] sm:text-base">
                {profile.zone === 'inside-dhaka' ? 'Dhaka Metro' : 'Nationwide'}
              </span>
            </div>
          </div>

          {/* Profile Section Switcher */}
          <div
            role="tablist"
            aria-label="Profile sections"
            className="flex items-center gap-1 rounded-lg bg-[#ECECE8] p-1"
          >
            {(
              [
                { key: 'all', label: 'All Profile' },
                { key: 'wishlist', label: `Wishlist (${wishlistProducts.length})` },
                { key: 'orders', label: `Orders (${orders.length})` },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 cursor-pointer rounded-md px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#52524E] hover:text-[#141413]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Delivery & Payment Details (View vs Edit Mode) */}
          {(activeTab === 'all' || editing) && (
            <>
          {editing ? (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-4 sm:p-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-[#141413]">
                  Update Personal &amp; Delivery Details
                </h3>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#52524E] hover:text-[#141413]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset Demo</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label htmlFor="profile-name" className="block text-xs font-medium text-[#141413]">
                    Full Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#D4D4CE] bg-white px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="profile-email" className="block text-xs font-medium text-[#141413]">
                    Email Address
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#D4D4CE] bg-white px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="profile-phone" className="block text-xs font-medium text-[#141413]">
                    Mobile Number
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#D4D4CE] bg-white px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="profile-payment" className="block text-xs font-medium text-[#141413]">
                    Preferred Payment
                  </label>
                  <select
                    id="profile-payment"
                    value={preferredPayment}
                    onChange={(e) => setPreferredPayment(e.target.value as PaymentMethod)}
                    className="h-10 w-full rounded-lg border border-[#D4D4CE] bg-white px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                  >
                    <option value="cod">Cash on Delivery (COD)</option>
                    <option value="bkash">bKash Wallet</option>
                    <option value="nagad">Nagad Wallet</option>
                    <option value="card">Visa / Mastercard</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setZone('inside-dhaka')}
                  className={`h-10 cursor-pointer rounded-lg border px-3 text-xs font-medium ${
                    zone === 'inside-dhaka'
                      ? 'border-[#1B365D] bg-white text-[#1B365D]'
                      : 'border-[#D4D4CE] bg-white text-[#52524E]'
                  }`}
                >
                  Inside Dhaka (৳70)
                </button>
                <button
                  type="button"
                  onClick={() => setZone('outside-dhaka')}
                  className={`h-10 cursor-pointer rounded-lg border px-3 text-xs font-medium ${
                    zone === 'outside-dhaka'
                      ? 'border-[#1B365D] bg-white text-[#1B365D]'
                      : 'border-[#D4D4CE] bg-white text-[#52524E]'
                  }`}
                >
                  Outside Dhaka (৳120)
                </button>
              </div>

              <div className="space-y-1">
                <label htmlFor="profile-address" className="block text-xs font-medium text-[#141413]">
                  Default Delivery Address
                </label>
                <input
                  id="profile-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#D4D4CE] bg-white px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="h-10 w-full cursor-pointer rounded-lg bg-[#1B365D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#142947]"
              >
                Save Changes
              </button>
            </form>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E5E5E2] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#52524E]">
                  <MapPin className="h-3.5 w-3.5 text-[#1B365D]" aria-hidden="true" />
                  <span>Default Delivery Address</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#141413]">
                  {profile.address}
                </p>
                <p className="mt-0.5 text-xs text-[#73736E]">
                  {profile.zone === 'inside-dhaka'
                    ? 'Inside Dhaka Metro · 24–48 hr dispatch'
                    : 'Outside Dhaka · 3–5 day courier'}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E5E2] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#52524E]">
                  <Wallet className="h-3.5 w-3.5 text-[#1B365D]" aria-hidden="true" />
                  <span>Contact &amp; Payment Preference</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#141413]">
                  {PAYMENT_LABELS[profile.preferredPayment]}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#73736E]">
                  <Phone className="h-3 w-3" aria-hidden="true" />
                  <span>{profile.phone}</span>
                </p>
              </div>
            </div>
          )}

          {/* Member Promo Vouchers */}
          {activeTab === 'all' && (
            <div className="space-y-2.5 border-t border-[#E5E5E2] pt-5">
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-[#1B365D]" aria-hidden="true" />
                <h3 className="font-display text-sm font-semibold tracking-wide text-[#52524E] uppercase">
                  Available Member Vouchers
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  { code: 'WELCOME10', desc: '10% off entire bag' },
                  { code: 'DHAKA100', desc: '৳100 instant order credit' },
                ].map((voucher) => {
                  const isApplied = appliedVoucher === voucher.code;
                  return (
                    <div
                      key={voucher.code}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] px-3.5 py-2.5"
                    >
                      <div>
                        <p className="font-mono text-xs font-bold text-[#141413]">
                          {voucher.code}
                        </p>
                        <p className="text-[11px] text-[#52524E]">{voucher.desc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onApplyVoucher(voucher.code);
                          setAppliedVoucher(voucher.code);
                        }}
                        className="h-8 shrink-0 cursor-pointer rounded-md border border-[#D4D4CE] bg-white px-2.5 text-xs font-medium text-[#1B365D] hover:border-[#1B365D]"
                      >
                        {isApplied ? 'Applied' : 'Use Code'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
            </>
          )}

          {/* Dedicated Wishlist Section */}
          {(activeTab === 'all' || activeTab === 'wishlist') && (
            <section
              aria-label="Wishlist"
              className={`space-y-3 ${activeTab === 'all' ? 'border-t border-[#E5E5E2] pt-5' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 fill-[#B91C1C] text-[#B91C1C]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold tracking-wide text-[#52524E] uppercase">
                    Wishlist ({wishlistProducts.length})
                  </h3>
                </div>
              </div>

              {wishlistProducts.length === 0 ? (
                <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-5 text-center">
                  <p className="font-display text-sm font-semibold text-[#141413]">
                    Your wishlist is empty
                  </p>
                  <p className="mt-1 text-xs text-[#52524E]">
                    Tap the heart icon on any shirt, polo, or hoodie to save it here for later.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {wishlistProducts.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-3 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onViewProduct(item)}
                          className="shrink-0 cursor-pointer"
                        >
                          <ProductVisual
                            src={item.image}
                            alt={item.name}
                            garmentKind={item.garmentKind}
                            primaryHex={item.primaryHex}
                            accentHex={item.accentHex}
                            pattern={item.pattern}
                            className="h-16 w-20 rounded-lg border border-[#E5E5E2]"
                          />
                        </button>
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => onViewProduct(item)}
                            className="block w-full cursor-pointer text-left"
                          >
                            <p className="truncate font-display text-sm font-semibold text-[#141413] hover:text-[#1B365D]">
                              {item.name}
                            </p>
                          </button>
                          <p className="mt-0.5 truncate text-xs text-[#52524E]">
                            {item.collectionLabel}
                          </p>
                          <div className="mt-1 flex items-baseline gap-2 tabular-nums">
                            <span className="text-xs font-semibold text-[#141413]">
                              {formatBDT(item.price)}
                            </span>
                            {item.compareAtPrice && (
                              <span className="text-[11px] text-[#73736E] line-through">
                                {formatBDT(item.compareAtPrice)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => onAddWishlistItemToBag(item)}
                          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1B365D] px-3 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-[#142947]"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Bag</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveWishlist(item.id)}
                          aria-label={`Remove ${item.name} from wishlist`}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#D4D4CE] bg-white text-[#52524E] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Complete Order History */}
          {(activeTab === 'all' || activeTab === 'orders') && (
            <div
              className={`space-y-3 ${activeTab === 'all' ? 'border-t border-[#E5E5E2] pt-5' : ''}`}
            >
              <h3 className="font-display text-sm font-semibold tracking-wide text-[#52524E] uppercase">
                Order History ({orders.length})
              </h3>

              <div className="space-y-2.5">
                {orders.map((order) => (
                  <div
                    key={order.orderId}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-3.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-mono text-xs font-semibold text-[#141413]">
                          Order #{order.orderId}
                        </p>
                        <span className="text-[11px] text-[#73736E]">
                          {new Date(order.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#52524E]">
                        {order.items.length} {order.items.length === 1 ? 'item' : 'items'} ·{' '}
                        <span className="font-medium text-[#1B365D]">{order.stage}</span> ·{' '}
                        <span className="font-semibold text-[#141413] tabular-nums">
                          {formatBDT(order.total)}
                        </span>
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => downloadOrderCashMemo(order)}
                        aria-label={`Download cash memo for order ${order.orderId}`}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4CE] bg-white px-2.5 text-xs font-medium text-[#141413] hover:border-[#1B365D]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">Memo</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onTrackOrder(order.orderId)}
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4CE] bg-white px-3 text-xs font-medium text-[#141413] hover:border-[#1B365D]"
                      >
                        <Package className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Track</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
