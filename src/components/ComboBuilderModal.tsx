import { Check, Layers, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatBDT } from '../data/products';
import { GarmentSize, Product } from '../types/store';
import { ProductVisual } from './GarmentIllustration';

interface ComboBuilderModalProps {
  products: Product[];
  onAddBundleToBag: (bundleDescription: string, retailTotal: number) => void;
  onClose: () => void;
}

const BUNDLE_PRICE = 2499;
const SIZES: GarmentSize[] = ['M', 'L', 'XL', 'XXL'];

export function ComboBuilderModal({
  products,
  onAddBundleToBag,
  onClose,
}: ComboBuilderModalProps) {
  const shirtChoices = useMemo(
    () =>
      products.filter(
        (p) =>
          (p.category === 'solid-shirts' || p.category === 'stripe-shirts') &&
          p.id !== 'white-oxford-trio-pack'
      ),
    [products]
  );

  const poloChoices = useMemo(
    () => products.filter((p) => p.category === 'polos'),
    [products]
  );

  const [shirtOneId, setShirtOneId] = useState(shirtChoices[0]?.id ?? '');
  const [shirtOneSize, setShirtOneSize] = useState<GarmentSize>('L');

  const [shirtTwoId, setShirtTwoId] = useState(
    shirtChoices[1]?.id ?? shirtChoices[0]?.id ?? ''
  );
  const [shirtTwoSize, setShirtTwoSize] = useState<GarmentSize>('L');

  const [poloId, setPoloId] = useState(poloChoices[0]?.id ?? '');
  const [poloSize, setPoloSize] = useState<GarmentSize>('L');

  const shirtOne = shirtChoices.find((p) => p.id === shirtOneId) ?? shirtChoices[0];
  const shirtTwo = shirtChoices.find((p) => p.id === shirtTwoId) ?? shirtChoices[0];
  const polo = poloChoices.find((p) => p.id === poloId) ?? poloChoices[0];

  const retailTotal =
    (shirtOne?.price ?? 990) + (shirtTwo?.price ?? 1090) + (polo?.price ?? 790);
  const savings = Math.max(0, retailTotal - BUNDLE_PRICE);

  const handleConfirmBundle = () => {
    if (!shirtOne || !shirtTwo || !polo) return;
    const summary = `${shirtOne.name} (${shirtOneSize}) + ${shirtTwo.name} (${shirtTwoSize}) + ${polo.name} (${poloSize})`;
    onAddBundleToBag(summary, retailTotal);
  };

  const slots = [
    {
      label: '01. First Tailored Shirt',
      choices: shirtChoices,
      selected: shirtOne,
      selectedId: shirtOneId,
      onSelectId: setShirtOneId,
      size: shirtOneSize,
      onSelectSize: setShirtOneSize,
    },
    {
      label: '02. Second Tailored Shirt',
      choices: shirtChoices,
      selected: shirtTwo,
      selectedId: shirtTwoId,
      onSelectId: setShirtTwoId,
      size: shirtTwoSize,
      onSelectSize: setShirtTwoSize,
    },
    {
      label: '03. Half-Sleeve Piqué Polo',
      choices: poloChoices,
      selected: polo,
      selectedId: poloId,
      onSelectId: setPoloId,
      size: poloSize,
      onSelectSize: setPoloSize,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="3-piece bundle builder"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-[#E5E5E2] bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E5E5E2] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-[#1B365D]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-[#141413]">
                Build Your 3-Piece Wardrobe Bundle
              </h2>
              <p className="text-xs text-[#52524E]">
                Any 2 Shirts + 1 Half-Sleeve Polo for {formatBDT(BUNDLE_PRICE)} · Free Nationwide Delivery
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bundle builder"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F8F9FA] hover:text-[#141413]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          {slots.map((slot) => (
            <div
              key={slot.label}
              className="flex flex-col gap-4 rounded-xl border border-[#E5E5E2] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center"
            >
              {slot.selected && (
                <ProductVisual
                  src={slot.selected.image}
                  alt={slot.selected.name}
                  garmentKind={slot.selected.garmentKind}
                  primaryHex={slot.selected.primaryHex}
                  accentHex={slot.selected.accentHex}
                  pattern={slot.selected.pattern}
                  className="h-20 w-24 shrink-0 rounded-lg border border-[#E5E5E2]"
                />
              )}

              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-[#1B365D] uppercase">
                    {slot.label}
                  </span>
                  {slot.selected && (
                    <span className="text-xs text-[#52524E] tabular-nums">
                      Individual: {formatBDT(slot.selected.price)}
                    </span>
                  )}
                </div>

                <select
                  value={slot.selectedId}
                  onChange={(e) => slot.onSelectId(e.target.value)}
                  aria-label={slot.label}
                  className="h-10 w-full cursor-pointer rounded-lg border border-[#D4D4CE] bg-white px-3 text-sm font-medium text-[#141413] focus:border-[#1B365D] focus:outline-none"
                >
                  {slot.choices.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({formatBDT(item.price)})
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#52524E]">Size:</span>
                  <div className="flex gap-1.5">
                    {SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => slot.onSelectSize(sz)}
                        className={`h-8 min-w-[36px] cursor-pointer rounded-md border px-2 text-xs font-semibold transition-colors ${
                          slot.size === sz
                            ? 'border-[#1B365D] bg-[#1B365D] text-white'
                            : 'border-[#D4D4CE] bg-white text-[#141413]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Bundle Pricing Summary */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E5E2] bg-white p-5 sm:flex-row sm:items-center">
            <div className="space-y-1 tabular-nums">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-2xl font-bold text-[#141413]">
                  {formatBDT(BUNDLE_PRICE)}
                </span>
                <span className="text-sm text-[#73736E] line-through">
                  {formatBDT(retailTotal)}
                </span>
                <span className="text-xs font-semibold text-[#0F4C3A]">
                  You Save {formatBDT(savings)}
                </span>
              </div>
              <p className="text-xs text-[#52524E]">
                Qualifies automatically for free Cash on Delivery nationwide.
              </p>
            </div>

            <button
              type="button"
              onClick={handleConfirmBundle}
              className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#142947]"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Add Bundle to Bag</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
