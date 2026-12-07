import { Check, Download, Package, Search, X } from 'lucide-react';
import { useState } from 'react';
import { formatBDT } from '../data/products';
import { OrderRecord, OrderStage } from '../types/store';
import { downloadOrderCashMemo } from '../utils/invoice';

interface OrderTrackerModalProps {
  orders: OrderRecord[];
  initialOrderId?: string;
  onClose: () => void;
}

const STAGES: OrderStage[] = [
  'Order Placed',
  'Quality Check & Packing',
  'Out for Delivery',
  'Delivered',
];

export function OrderTrackerModal({
  orders,
  initialOrderId = 'DM-1024',
  onClose,
}: OrderTrackerModalProps) {
  const [query, setQuery] = useState(initialOrderId);
  const [searchedId, setSearchedId] = useState(initialOrderId);

  const matchedOrder = orders.find(
    (o) => o.orderId.toUpperCase() === searchedId.trim().toUpperCase()
  );

  const activeStageIdx = matchedOrder ? STAGES.indexOf(matchedOrder.stage) : -1;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedId(query);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Track your order"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#E5E5E2] bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E5E2] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Package className="h-5 w-5 text-[#1B365D]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#141413]">
              Track Your Order
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F8F9FA] hover:text-[#141413]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <form onSubmit={handleSearch} className="flex gap-2.5">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#73736E]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Order ID (e.g. DM-1024)"
                aria-label="Order ID"
                className="h-10 w-full rounded-lg border border-[#D4D4CE] pr-3 pl-9 font-mono text-sm uppercase focus:border-[#1B365D] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-10 cursor-pointer rounded-lg bg-[#1B365D] px-5 text-sm font-medium text-white hover:bg-[#142947]"
            >
              Track
            </button>
          </form>

          {/* Quick Select Recent Orders */}
          {orders.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#52524E]">
              <span>Recent IDs:</span>
              {orders.slice(0, 4).map((ord) => (
                <button
                  key={ord.orderId}
                  type="button"
                  onClick={() => {
                    setQuery(ord.orderId);
                    setSearchedId(ord.orderId);
                  }}
                  className="cursor-pointer rounded-md border border-[#D4D4CE] bg-[#F8F9FA] px-2.5 py-1 font-mono font-medium text-[#141413] hover:border-[#1B365D]"
                >
                  {ord.orderId}
                </button>
              ))}
            </div>
          )}

          {!matchedOrder ? (
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-6 text-center">
              <p className="font-display text-base font-semibold text-[#141413]">
                No order found for &ldquo;{searchedId}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#52524E]">
                Check the Order ID from your SMS confirmation or try sample order DM-1024.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-4">
                <div>
                  <p className="font-mono text-sm font-semibold text-[#141413]">
                    Order #{matchedOrder.orderId}
                  </p>
                  <p className="text-xs text-[#52524E]">
                    {matchedOrder.customerName} · {matchedOrder.phone}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-[#1B365D]">
                    {matchedOrder.stage}
                  </p>
                  <p className="text-xs text-[#52524E]">
                    {matchedOrder.estimatedDelivery}
                  </p>
                </div>
              </div>

              {/* 4-Step Progress Bar */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {STAGES.map((stage, idx) => {
                  const completed = idx <= activeStageIdx;
                  return (
                    <div
                      key={stage}
                      className={`rounded-lg border p-3 text-xs ${
                        completed
                          ? 'border-[#1B365D] bg-[#F3F6FA] text-[#141413]'
                          : 'border-[#E5E5E2] bg-white text-[#73736E]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-semibold">
                          0{idx + 1}
                        </span>
                        {completed && (
                          <Check className="h-3.5 w-3.5 text-[#1B365D]" aria-hidden="true" />
                        )}
                      </div>
                      <p className="mt-1.5 font-medium">{stage}</p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2 border-t border-[#E5E5E2] pt-4 text-sm tabular-nums">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium tracking-wider text-[#52524E] uppercase">
                    Items in Parcel
                  </p>
                  <button
                    type="button"
                    onClick={() => downloadOrderCashMemo(matchedOrder)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#1B365D] hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Cash Memo</span>
                  </button>
                </div>
                {matchedOrder.items.map((item) => (
                  <div key={item.key} className="flex justify-between text-[#52524E]">
                    <span>
                      {item.name} ({item.size}) × {item.quantity}
                    </span>
                    <span className="font-medium text-[#141413]">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-[#E5E5E2] pt-2 font-semibold text-[#141413]">
                  <span>Total ({matchedOrder.paymentMethod.toUpperCase()})</span>
                  <span>{formatBDT(matchedOrder.total)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
