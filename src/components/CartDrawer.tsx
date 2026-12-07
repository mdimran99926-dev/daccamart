import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { formatBDT, FREE_SHIPPING_THRESHOLD, PROMO_CODES } from '../data/products';
import { CartItem } from '../types/store';
import { ProductVisual } from './GarmentIllustration';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  promoCode: string;
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onApplyPromo: (code: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  promoCode,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoError, setPromoError] = useState('');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const promoRule = promoCode ? PROMO_CODES[promoCode] : undefined;
  const discountAmount = promoRule
    ? promoRule.type === 'percent'
      ? Math.round((subtotal * promoRule.value) / 100)
      : Math.min(subtotal, promoRule.value)
    : 0;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const netSubtotal = Math.max(0, subtotal - discountAmount);

  const whatsappSummary = encodeURIComponent(
    `Hello DaccaMart! I'd like to order:\n${items
      .map((i) => `- ${i.name} (${i.size}, ${i.color}) x${i.quantity} = ${formatBDT(i.price * i.quantity)}`)
      .join('\n')}\nEstimated Total: ${formatBDT(netSubtotal)}`
  );

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo('');
      setPromoError('');
      return;
    }
    if (PROMO_CODES[cleaned]) {
      onApplyPromo(cleaned);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try WELCOME10 or DHAKA100.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#E5E5E2] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E5E2] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#1B365D]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#141413]">
              Your Bag
            </h2>
            <span className="text-xs font-medium text-[#52524E] tabular-nums">
              ({items.reduce((acc, i) => acc + i.quantity, 0)} items)
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag drawer"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F8F9FA] hover:text-[#141413]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="border-b border-[#E5E5E2] bg-[#F8F9FA] px-6 py-3">
          <p className="text-xs font-medium text-[#141413] tabular-nums">
            {remainingForFreeShipping === 0
              ? 'Free nationwide delivery unlocked'
              : `Add ${formatBDT(remainingForFreeShipping)} more for free nationwide delivery`}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E5E2]">
            <div
              className="h-full bg-[#1B365D] transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Itemized List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-base font-semibold text-[#141413]">
                Your shopping bag is empty
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#52524E]">
                Explore tailored shirts, piqué polos, and winter fleece to start your order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 h-10 cursor-pointer rounded-lg bg-[#1B365D] px-5 text-sm font-medium text-white hover:bg-[#142947]"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E5E2]">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <ProductVisual
                    src={item.image}
                    alt={item.name}
                    garmentKind={item.garmentKind}
                    primaryHex={item.colorHex}
                    accentHex={item.accentHex}
                    pattern={item.pattern}
                    className="h-20 w-24 shrink-0 rounded-lg border border-[#E5E5E2]"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-sm font-semibold text-[#141413]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#52524E]">
                          Size {item.size} · {item.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="cursor-pointer p-1 text-[#73736E] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex h-8 items-center rounded-md border border-[#D4D4CE]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label="Decrease item quantity"
                          className="flex h-full w-7 cursor-pointer items-center justify-center text-[#52524E] hover:text-[#141413]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label="Increase item quantity"
                          className="flex h-full w-7 cursor-pointer items-center justify-center text-[#52524E] hover:text-[#141413]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#141413] tabular-nums">
                        {formatBDT(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {items.length > 0 && (
          <div className="space-y-4 border-t border-[#E5E5E2] bg-[#F8F9FA] px-6 py-5">
            <form onSubmit={handlePromoSubmit} className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (e.g. WELCOME10)"
                  aria-label="Promo code"
                  className="h-9 flex-1 rounded-md border border-[#D4D4CE] bg-white px-3 text-xs text-[#141413] uppercase placeholder:normal-case placeholder:text-[#73736E] focus:border-[#1B365D] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-9 cursor-pointer rounded-md border border-[#D4D4CE] bg-white px-3 text-xs font-medium text-[#141413] hover:border-[#141413]"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-xs text-[#B91C1C]">{promoError}</p>}
              {promoRule && (
                <div className="flex items-center justify-between text-xs text-[#0F4C3A]">
                  <span>{promoRule.label} applied</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput('');
                      onApplyPromo('');
                    }}
                    className="cursor-pointer underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-1.5 text-sm tabular-nums">
              <div className="flex justify-between text-[#52524E]">
                <span>Subtotal</span>
                <span>{formatBDT(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#0F4C3A]">
                  <span>Promo Discount</span>
                  <span>-{formatBDT(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#E5E5E2] pt-2 font-semibold text-[#141413]">
                <span>Estimated Total</span>
                <span>{formatBDT(netSubtotal)}</span>
              </div>
              <p className="text-xs text-[#73736E]">
                Delivery charge calculated at next step (Free over {formatBDT(FREE_SHIPPING_THRESHOLD)}).
              </p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="h-11 w-full cursor-pointer rounded-lg bg-[#1B365D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#142947]"
              >
                Proceed to Checkout
              </button>
              <a
                href={`https://wa.me/8801970085954?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-4 text-xs font-semibold text-[#166534] transition-colors hover:bg-[#DCFCE7]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Bag Order on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
