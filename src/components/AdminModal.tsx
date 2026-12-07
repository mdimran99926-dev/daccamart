import { Package, Plus, RotateCcw, Settings2, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { formatBDT } from '../data/products';
import {
  CategoryKey,
  GarmentKind,
  OrderRecord,
  OrderStage,
  Product,
} from '../types/store';

interface AdminModalProps {
  products: Product[];
  orders: OrderRecord[];
  onUpdateOrderStage: (orderId: string, stage: OrderStage) => void;
  onToggleStock: (productId: string) => void;
  onUpdatePrice: (productId: string, nextPrice: number) => void;
  onAddProduct: (product: Product) => void;
  onResetDemoData: () => void;
  onClose: () => void;
}

const ORDER_STAGES: OrderStage[] = [
  'Order Placed',
  'Quality Check & Packing',
  'Out for Delivery',
  'Delivered',
];

export function AdminModal({
  products,
  orders,
  onUpdateOrderStage,
  onToggleStock,
  onUpdatePrice,
  onAddProduct,
  onResetDemoData,
  onClose,
}: AdminModalProps) {
  const [tab, setTab] = useState<'orders' | 'catalog'>('orders');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<Exclude<CategoryKey, 'all'>>('solid-shirts');
  const [newPrice, setNewPrice] = useState('1150');
  const [newFabric, setNewFabric] = useState('100% Combed Ring-Spun Cotton (150 GSM)');
  const [newColorName, setNewColorName] = useState('Royal Navy');
  const [newColorHex, setNewColorHex] = useState('#1E3A5F');

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const priceNum = Math.max(100, Number(newPrice) || 990);
    const kind: GarmentKind =
      newCategory === 'polos'
        ? 'polo'
        : newCategory === 'hoodies'
          ? 'sweatshirt'
          : 'shirt';

    const created: Product = {
      id: `custom-${Date.now()}`,
      sku: `DM-AD-${Math.floor(600 + Math.random() * 399)}`,
      name: newName.trim(),
      collectionLabel: 'ADMIN ADDED · STUDIO ARCHIVE',
      category: newCategory,
      price: priceNum,
      compareAtPrice: Math.round(priceNum * 1.2),
      statusText: 'New Arrival',
      garmentKind: kind,
      pattern: newCategory === 'stripe-shirts' ? 'stripe' : newCategory === 'polos' ? 'pique' : 'solid',
      primaryHex: newColorHex,
      accentHex: newCategory === 'stripe-shirts' ? '#F8FAFC' : undefined,
      fabric: newFabric.trim() || '100% Combed Cotton',
      fit: 'Tailored Fit',
      description: 'Added directly via the DaccaMart Demo Admin storefront console.',
      colors: [{ name: newColorName.trim() || 'Primary', hex: newColorHex }],
      sizes: ['M', 'L', 'XL', 'XXL'],
      inStock: true,
      featuredRank: 0,
      rating: 5.0,
      reviews: [],
    };

    onAddProduct(created);
    setNewName('');
    setShowAddForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Demo Admin Console"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-[#E5E5E2] bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#E5E5E2] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Settings2 className="h-5 w-5 text-[#1B365D]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#141413]">
                Storefront Demo Admin
              </h2>
              <p className="text-xs text-[#52524E]">
                Live order fulfillment control &amp; catalog manager
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onResetDemoData}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4D4CE] bg-white px-3 text-xs font-medium text-[#52524E] hover:border-[#141413] hover:text-[#141413]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset Demo Data</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin panel"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F8F9FA] hover:text-[#141413]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6">
          {/* KPI Summary Strip */}
          <div className="grid grid-cols-3 gap-3 tabular-nums">
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-4">
              <span className="text-xs text-[#52524E]">Active Orders</span>
              <p className="mt-1 font-display text-xl font-bold text-[#141413]">
                {orders.length}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-4">
              <span className="text-xs text-[#52524E]">Gross Order Value</span>
              <p className="mt-1 font-display text-xl font-bold text-[#141413]">
                {formatBDT(totalRevenue)}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-4">
              <span className="text-xs text-[#52524E]">In-Stock SKUs</span>
              <p className="mt-1 font-display text-xl font-bold text-[#141413]">
                {products.filter((p) => p.inStock).length} / {products.length}
              </p>
            </div>
          </div>

          {/* Admin Section Tabs */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-[#ECECE8] p-1">
              <button
                type="button"
                onClick={() => setTab('orders')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                  tab === 'orders'
                    ? 'bg-white text-[#141413] shadow-xs'
                    : 'text-[#52524E] hover:text-[#141413]'
                }`}
              >
                <Package className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Orders ({orders.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setTab('catalog')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
                  tab === 'catalog'
                    ? 'bg-white text-[#141413] shadow-xs'
                    : 'text-[#52524E] hover:text-[#141413]'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Catalog ({products.length})</span>
              </button>
            </div>

            {tab === 'catalog' && (
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1B365D] px-3.5 text-xs font-semibold text-white hover:bg-[#142947]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showAddForm ? 'Cancel' : 'Add Product'}</span>
              </button>
            )}
          </div>

          {tab === 'orders' ? (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#141413]">
                        #{order.orderId}
                      </span>
                      <span className="text-xs text-[#52524E]">
                        {order.customerName} · {order.phone}
                      </span>
                    </div>
                    <p className="text-xs text-[#52524E] tabular-nums">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'} ·{' '}
                      <strong className="text-[#141413]">{formatBDT(order.total)}</strong> ·{' '}
                      {order.paymentMethod.toUpperCase()} · {order.district || (order.zone === 'inside-dhaka' ? 'Dhaka Metro' : 'Outside Dhaka')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label htmlFor={`stage-${order.orderId}`} className="text-xs text-[#52524E]">
                      Stage:
                    </label>
                    <select
                      id={`stage-${order.orderId}`}
                      value={order.stage}
                      onChange={(e) =>
                        onUpdateOrderStage(order.orderId, e.target.value as OrderStage)
                      }
                      className="h-9 cursor-pointer rounded-lg border border-[#D4D4CE] bg-white px-2.5 text-xs font-semibold text-[#1B365D] focus:border-[#1B365D] focus:outline-none"
                    >
                      {ORDER_STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {showAddForm && (
                <form
                  onSubmit={handleCreateProduct}
                  className="space-y-3 rounded-xl border border-[#1B365D]/30 bg-[#F3F6FA] p-4"
                >
                  <h3 className="font-display text-sm font-bold text-[#141413]">
                    Add New Garment to Live Catalog
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Product Name (e.g. Royal Linen Shirt)"
                      className="h-9 rounded-lg border border-[#D4D4CE] bg-white px-3 text-xs focus:border-[#1B365D] focus:outline-none sm:col-span-2"
                    />
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as Exclude<CategoryKey, 'all'>)
                      }
                      className="h-9 rounded-lg border border-[#D4D4CE] bg-white px-2.5 text-xs focus:border-[#1B365D] focus:outline-none"
                    >
                      <option value="solid-shirts">Solid Shirts</option>
                      <option value="stripe-shirts">Stripe Editions</option>
                      <option value="polos">Half-Sleeve Polos</option>
                      <option value="hoodies">Hoodies &amp; Sweats</option>
                    </select>
                    <input
                      type="number"
                      min={100}
                      required
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="Price in BDT"
                      className="h-9 rounded-lg border border-[#D4D4CE] bg-white px-3 text-xs tabular-nums focus:border-[#1B365D] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newFabric}
                      onChange={(e) => setNewFabric(e.target.value)}
                      placeholder="Fabric specification"
                      className="h-9 rounded-lg border border-[#D4D4CE] bg-white px-3 text-xs focus:border-[#1B365D] focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={newColorHex}
                        onChange={(e) => setNewColorHex(e.target.value)}
                        aria-label="Garment color"
                        className="h-9 w-10 cursor-pointer rounded border border-[#D4D4CE] bg-white p-0.5"
                      />
                      <input
                        type="text"
                        value={newColorName}
                        onChange={(e) => setNewColorName(e.target.value)}
                        placeholder="Color name"
                        className="h-9 flex-1 rounded-lg border border-[#D4D4CE] bg-white px-2.5 text-xs focus:border-[#1B365D] focus:outline-none"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="h-9 cursor-pointer rounded-lg bg-[#1B365D] px-4 text-xs font-semibold text-white hover:bg-[#142947]"
                  >
                    Publish to Storefront
                  </button>
                </form>
              )}

              <div className="divide-y divide-[#E5E5E2] overflow-hidden rounded-xl border border-[#E5E5E2]">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex flex-col justify-between gap-3 bg-white p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-[#141413]">
                        {prod.name}
                      </p>
                      <p className="text-xs text-[#52524E]">
                        <span className="font-mono">{prod.sku}</span> · {prod.category}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-[#52524E]">৳</span>
                        <input
                          type="number"
                          min={100}
                          value={prod.price}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (val >= 100) onUpdatePrice(prod.id, val);
                          }}
                          aria-label={`Price for ${prod.name}`}
                          className="h-8 w-20 rounded-md border border-[#D4D4CE] px-2 text-xs font-semibold tabular-nums focus:border-[#1B365D] focus:outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleStock(prod.id)}
                        className={`h-8 min-w-[96px] cursor-pointer rounded-md border px-2.5 text-xs font-semibold transition-colors ${
                          prod.inStock
                            ? 'border-[#BBF7D0] bg-[#ECFDF5] text-[#0F4C3A]'
                            : 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]'
                        }`}
                      >
                        {prod.inStock ? 'In Stock' : 'Sold Out'}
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
