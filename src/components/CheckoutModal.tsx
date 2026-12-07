import { CheckCircle2, Download, Printer, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { BANGLADESH_DIVISIONS, getZoneForDistrict } from '../data/bangladeshLocations';
import {
  formatBDT,
  FREE_SHIPPING_THRESHOLD,
  INSIDE_DHAKA_FEE,
  OUTSIDE_DHAKA_FEE,
  PROMO_CODES,
} from '../data/products';
import {
  CartItem,
  OrderRecord,
  PaymentMethod,
} from '../types/store';
import { downloadOrderCashMemo } from '../utils/invoice';
import { CustomerProfile } from './ProfileModal';

interface CheckoutModalProps {
  items: CartItem[];
  promoCode: string;
  initialProfile?: CustomerProfile;
  onClose: () => void;
  onOrderConfirmed: (order: OrderRecord) => void;
  onTrackNewOrder: (orderId: string) => void;
}

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; note: string }[] = [
  { id: 'cod', label: 'Cash on Delivery (COD)', note: 'Pay in cash to courier on arrival' },
  { id: 'bkash', label: 'bKash Payment', note: 'Interactive wallet verification' },
  { id: 'nagad', label: 'Nagad Payment', note: 'Instant wallet verification' },
  { id: 'card', label: 'Visa / Mastercard', note: 'Debit or credit card' },
];

export function CheckoutModal({
  items,
  promoCode,
  initialProfile,
  onClose,
  onOrderConfirmed,
  onTrackNewOrder,
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState(initialProfile?.name ?? '');
  const [phone, setPhone] = useState(initialProfile?.phone ?? '');
  const [division, setDivision] = useState('Dhaka');
  const [district, setDistrict] = useState(
    initialProfile?.zone === 'outside-dhaka' ? 'Chattogram' : 'Dhaka Metro'
  );
  const [address, setAddress] = useState(initialProfile?.address ?? '');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    initialProfile?.preferredPayment ?? 'cod'
  );
  const [errorMsg, setErrorMsg] = useState('');

  // Interactive bKash / Nagad demo step
  const [walletStep, setWalletStep] = useState(false);
  const [walletNumber, setWalletNumber] = useState(initialProfile?.phone ?? '');
  const [trxId, setTrxId] = useState('');

  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const selectedDivisionObj =
    BANGLADESH_DIVISIONS.find((d) => d.division === division) ?? BANGLADESH_DIVISIONS[0];

  const zone = getZoneForDistrict(district);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const promoRule = promoCode ? PROMO_CODES[promoCode] : undefined;
  const discountAmount = promoRule
    ? promoRule.type === 'percent'
      ? Math.round((subtotal * promoRule.value) / 100)
      : Math.min(subtotal, promoRule.value)
    : 0;
  const shippingFee =
    subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : zone === 'inside-dhaka'
        ? INSIDE_DHAKA_FEE
        : OUTSIDE_DHAKA_FEE;
  const total = Math.max(0, subtotal - discountAmount) + shippingFee;

  const finalizeOrder = (verifiedTrxId?: string) => {
    const randomCode = Math.floor(1050 + Math.random() * 8900);
    const newOrder: OrderRecord = {
      orderId: `DM-${randomCode}`,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      division,
      district,
      zone,
      address: address.trim(),
      paymentMethod,
      transactionId: verifiedTrxId,
      promoCode: promoCode || undefined,
      discountAmount,
      shippingFee,
      subtotal,
      total,
      stage: 'Quality Check & Packing',
      estimatedDelivery:
        zone === 'inside-dhaka' ? 'Within 24–48 hours' : 'Within 3–5 business days',
      items: [...items],
    };

    setErrorMsg('');
    setWalletStep(false);
    setConfirmedOrder(newOrder);
    onOrderConfirmed(newOrder);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setErrorMsg('Please enter a valid Bangladesh mobile number (e.g. 01712345678).');
      return;
    }
    if (address.trim().length < 8) {
      setErrorMsg('Please enter your complete house, road, and area address.');
      return;
    }

    setErrorMsg('');
    if (paymentMethod === 'bkash' || paymentMethod === 'nagad') {
      setWalletStep(true);
      return;
    }
    finalizeOrder();
  };

  const handleWalletConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTrx = trxId.trim().toUpperCase();
    if (cleanTrx.length < 6) {
      setErrorMsg('Enter a valid Transaction ID (min 6 chars) or use Simulate Payment.');
      return;
    }
    finalizeOrder(cleanTrx);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-[#E5E5E2] bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E5E2] px-6 py-4">
          <h2 className="font-display text-lg font-bold text-[#141413]">
            {confirmedOrder
              ? 'Order Confirmation & Cash Memo'
              : walletStep
                ? `${paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Merchant Verification`
                : 'Express Checkout'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F8F9FA] hover:text-[#141413]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="space-y-6 p-6 sm:p-8">
            <div className="flex items-start gap-3.5 rounded-xl border border-[#D1FAE5] bg-[#ECFDF5] p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
              <div>
                <p className="font-display text-base font-bold text-[#0F4C3A]">
                  Order #{confirmedOrder.orderId} Confirmed — Preparing Shipment
                </p>
                <p className="mt-1 text-sm text-[#14532D]">
                  Thank you, {confirmedOrder.customerName}. Our Dhaka Rampura dispatch team
                  will verify your parcel and send an SMS update to {confirmedOrder.phone}.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-5 text-sm sm:grid-cols-2">
              <div>
                <span className="block text-xs text-[#73736E]">Delivery Address</span>
                <p className="mt-0.5 font-medium text-[#141413]">
                  {confirmedOrder.address}
                </p>
                <p className="text-xs text-[#52524E]">
                  {confirmedOrder.district}, {confirmedOrder.division} ·{' '}
                  {confirmedOrder.zone === 'inside-dhaka' ? 'Dhaka Metro' : 'Nationwide Courier'}
                </p>
              </div>
              <div>
                <span className="block text-xs text-[#73736E]">Payment &amp; ETA</span>
                <p className="mt-0.5 font-medium text-[#141413] uppercase">
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'Cash on Delivery'
                    : `${confirmedOrder.paymentMethod} ${confirmedOrder.transactionId ? `(${confirmedOrder.transactionId})` : ''}`}
                </p>
                <p className="text-xs text-[#52524E]">
                  Estimated arrival: {confirmedOrder.estimatedDelivery}
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t border-[#E5E5E2] pt-4 text-sm tabular-nums">
              {confirmedOrder.items.map((item) => (
                <div key={item.key} className="flex justify-between text-[#52524E]">
                  <span>
                    {item.name} ({item.size}, {item.color}) × {item.quantity}
                  </span>
                  <span className="font-medium text-[#141413]">
                    {formatBDT(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-2 text-[#52524E]">
                <span>Delivery Charge</span>
                <span>
                  {confirmedOrder.shippingFee === 0
                    ? 'Free'
                    : formatBDT(confirmedOrder.shippingFee)}
                </span>
              </div>
              {confirmedOrder.discountAmount > 0 && (
                <div className="flex justify-between text-[#0F4C3A]">
                  <span>Discount</span>
                  <span>-{formatBDT(confirmedOrder.discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#E5E5E2] pt-2 text-base font-bold text-[#141413]">
                <span>Total Payable</span>
                <span>{formatBDT(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onTrackNewOrder(confirmedOrder.orderId)}
                className="h-11 flex-1 cursor-pointer rounded-lg bg-[#1B365D] px-5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#142947]"
              >
                Track Order #{confirmedOrder.orderId}
              </button>
              <button
                type="button"
                onClick={() => downloadOrderCashMemo(confirmedOrder)}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#D4D4CE] bg-white px-4 text-sm font-medium text-[#141413] whitespace-nowrap hover:border-[#141413]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Cash Memo</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#D4D4CE] bg-white px-4 text-sm font-medium text-[#141413] whitespace-nowrap hover:border-[#141413]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print</span>
              </button>
            </div>
          </div>
        ) : walletStep ? (
          <form onSubmit={handleWalletConfirm} className="space-y-5 p-6 sm:p-8">
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#1B365D] uppercase">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Demo Mobile Wallet Gateway</span>
              </div>
              <p className="mt-2 text-sm text-[#141413]">
                Send <strong className="tabular-nums">{formatBDT(total)}</strong> via{' '}
                <strong>{paymentMethod === 'bkash' ? 'bKash' : 'Nagad'}</strong> Merchant Pay to{' '}
                <span className="font-mono font-bold">01970-085954</span>, then confirm below.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="wallet-num" className="block text-xs font-medium text-[#141413]">
                  Sender Wallet Number
                </label>
                <input
                  id="wallet-num"
                  type="tel"
                  required
                  value={walletNumber}
                  onChange={(e) => setWalletNumber(e.target.value)}
                  placeholder="017XX-XXXXXX"
                  className="h-10 w-full rounded-lg border border-[#D4D4CE] px-3 text-sm focus:border-[#1B365D] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="wallet-trx" className="block text-xs font-medium text-[#141413]">
                  Transaction ID (TrxID)
                </label>
                <input
                  id="wallet-trx"
                  type="text"
                  required
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  placeholder="e.g. TRX89A42K"
                  className="h-10 w-full rounded-lg border border-[#D4D4CE] px-3 font-mono text-sm uppercase focus:border-[#1B365D] focus:outline-none"
                />
              </div>
            </div>

            {errorMsg && <p className="text-xs font-medium text-[#B91C1C]">{errorMsg}</p>}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="h-11 flex-1 cursor-pointer rounded-lg bg-[#1B365D] px-5 text-sm font-semibold text-white hover:bg-[#142947]"
              >
                Verify &amp; Place Order
              </button>
              <button
                type="button"
                onClick={() => {
                  const demoCode = `TRX${Math.floor(100000 + Math.random() * 899999)}`;
                  finalizeOrder(demoCode);
                }}
                className="h-11 cursor-pointer rounded-lg border border-[#0F4C3A] bg-[#ECFDF5] px-4 text-xs font-semibold text-[#0F4C3A] hover:bg-[#D1FAE5]"
              >
                Simulate Instant Payment
              </button>
              <button
                type="button"
                onClick={() => {
                  setWalletStep(false);
                  setErrorMsg('');
                }}
                className="h-11 cursor-pointer rounded-lg border border-[#D4D4CE] px-4 text-sm font-medium text-[#141413]"
              >
                Back
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12">
            {/* Customer Details */}
            <div className="space-y-4 p-6 md:col-span-7">
              <h3 className="font-display text-sm font-semibold tracking-wide text-[#52524E] uppercase">
                Delivery Details (64 Districts)
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="checkout-name" className="block text-xs font-medium text-[#141413]">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Rafiqul Islam"
                    className="h-10 w-full rounded-lg border border-[#D4D4CE] px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#141413]">
                    Mobile Number
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 17XX-XXXXXX"
                    className="h-10 w-full rounded-lg border border-[#D4D4CE] px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="checkout-division" className="block text-xs font-medium text-[#141413]">
                    Division
                  </label>
                  <select
                    id="checkout-division"
                    value={division}
                    onChange={(e) => {
                      const nextDiv = e.target.value;
                      setDivision(nextDiv);
                      const divObj = BANGLADESH_DIVISIONS.find((d) => d.division === nextDiv);
                      if (divObj && divObj.districts.length > 0) {
                        setDistrict(divObj.districts[0]);
                      }
                    }}
                    className="h-10 w-full cursor-pointer rounded-lg border border-[#D4D4CE] bg-white px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                  >
                    {BANGLADESH_DIVISIONS.map((div) => (
                      <option key={div.division} value={div.division}>
                        {div.division}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="checkout-district" className="block text-xs font-medium text-[#141413]">
                    District (Auto-rates Shipping)
                  </label>
                  <select
                    id="checkout-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="h-10 w-full cursor-pointer rounded-lg border border-[#D4D4CE] bg-white px-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                  >
                    {selectedDivisionObj.districts.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="text-xs text-[#52524E] tabular-nums">
                Delivery Zone:{' '}
                <strong className="text-[#141413]">
                  {zone === 'inside-dhaka' ? 'Inside Dhaka Metro' : `${district} (Outside Dhaka)`}
                </strong>{' '}
                ·{' '}
                {shippingFee === 0
                  ? 'Free Delivery Unlocked'
                  : `৳${shippingFee} (${zone === 'inside-dhaka' ? '24–48 hrs' : '3–5 days'})`}
              </p>

              <div className="space-y-1.5">
                <label htmlFor="checkout-address" className="block text-xs font-medium text-[#141413]">
                  Full Street / Thana Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Block, Area / Upazila"
                  className="w-full rounded-lg border border-[#D4D4CE] p-3 text-sm text-[#141413] focus:border-[#1B365D] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#141413]">Payment Method</span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PAYMENT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`cursor-pointer rounded-lg border p-2.5 text-left transition-colors ${
                        paymentMethod === opt.id
                          ? 'border-[#1B365D] bg-[#F3F6FA]'
                          : 'border-[#D4D4CE] hover:border-[#141413]'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-[#141413]">
                        {opt.label}
                      </span>
                      <span className="block text-[11px] text-[#52524E]">{opt.note}</span>
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && <p className="text-xs font-medium text-[#B91C1C]">{errorMsg}</p>}
            </div>

            {/* Order Summary Column */}
            <div className="flex flex-col justify-between border-t border-[#E5E5E2] bg-[#F8F9FA] p-6 md:col-span-5 md:border-t-0 md:border-l">
              <div className="space-y-4">
                <h3 className="font-display text-sm font-semibold tracking-wide text-[#52524E] uppercase">
                  Order Summary
                </h3>

                <ul className="divide-y divide-[#E5E5E2] text-xs">
                  {items.map((item) => (
                    <li key={item.key} className="flex justify-between gap-2 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#141413]">{item.name}</p>
                        <p className="text-[#73736E]">
                          {item.size} · {item.color} × {item.quantity}
                        </p>
                      </div>
                      <span className="shrink-0 font-semibold text-[#141413] tabular-nums">
                        {formatBDT(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-1.5 border-t border-[#E5E5E2] pt-3 text-sm tabular-nums">
                  <div className="flex justify-between text-[#52524E]">
                    <span>Subtotal</span>
                    <span>{formatBDT(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#0F4C3A]">
                      <span>Promo ({promoCode})</span>
                      <span>-{formatBDT(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#52524E]">
                    <span>Delivery Fee</span>
                    <span>{shippingFee === 0 ? 'Free' : formatBDT(shippingFee)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#E5E5E2] pt-2 text-base font-bold text-[#141413]">
                    <span>Total Amount</span>
                    <span>{formatBDT(total)}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 h-11 w-full cursor-pointer rounded-lg bg-[#1B365D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#142947]"
              >
                {paymentMethod === 'bkash' || paymentMethod === 'nagad'
                  ? `Continue to ${paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} · ${formatBDT(total)}`
                  : `Confirm Order · ${formatBDT(total)}`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
