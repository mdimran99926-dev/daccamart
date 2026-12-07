import { useState } from 'react';
import {
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { formatBDT, SIZE_CHART } from '../data/products';
import { GarmentSize, Product, ProductReview } from '../types/store';
import { ProductVisual } from './GarmentIllustration';

interface ProductModalProps {
  product: Product;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (product: Product) => void;
  onAddReview: (productId: string, review: ProductReview) => void;
  onAddToBag: (
    product: Product,
    size: GarmentSize,
    colorName: string,
    colorHex: string,
    quantity: number
  ) => void;
  onBuyNow: (
    product: Product,
    size: GarmentSize,
    colorName: string,
    colorHex: string,
    quantity: number
  ) => void;
}

export function ProductModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddReview,
  onAddToBag,
  onBuyNow,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>(
    product.sizes.includes('L') ? 'L' : product.sizes[0]
  );
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerLocation, setReviewerLocation] = useState('Dhaka');
  const [reviewRating, setReviewRating] = useState(5);
  const [fitFeedback, setFitFeedback] = useState<ProductReview['fitFeedback']>('True to Size');
  const [reviewComment, setReviewComment] = useState('');

  const selectedColor = product.colors[selectedColorIndex] ?? product.colors[0];

  const whatsappText = encodeURIComponent(
    `Hello DaccaMart! I want to order ${product.name} (${product.sku}) - Size: ${selectedSize}, Color: ${selectedColor.name}, Price: ${formatBDT(product.price)}.`
  );

  const handleCopyShare = async () => {
    const shareText = `${product.name} (${formatBDT(product.price)}) — DaccaMart Menswear`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2200);
    } catch {
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2200);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, {
      id: `rev-${Date.now()}`,
      author: reviewerName.trim(),
      location: reviewerLocation.trim() || 'Dhaka',
      rating: reviewRating,
      fitFeedback,
      comment: reviewComment.trim(),
      date: new Date().toISOString().slice(0, 10),
    });
    setReviewerName('');
    setReviewComment('');
    setShowReviewForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-[#E5E5E2] bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E5E5E2] bg-white text-[#141413] hover:bg-[#F8F9FA]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Visual Column */}
          <div className="border-b border-[#E5E5E2] bg-[#F1F1EE] md:col-span-6 md:border-r md:border-b-0">
            <ProductVisual
              src={product.image}
              alt={product.name}
              garmentKind={product.garmentKind}
              primaryHex={selectedColor.hex}
              accentHex={product.accentHex}
              pattern={product.pattern}
              className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[460px]"
            />
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-6">
            <div className="space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#52524E]">
                  <span className="font-medium tracking-wider uppercase">
                    {product.collectionLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{product.sku}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#141413] tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                    {product.rating.toFixed(1)} ({product.reviews.length})
                  </span>
                </div>
                <h2
                  id="pdp-title"
                  className="mt-1.5 font-display text-2xl font-bold text-[#141413]"
                >
                  {product.name}
                </h2>
                <div className="mt-2.5 flex items-baseline gap-3 tabular-nums">
                  <span className="text-xl font-bold text-[#141413]">
                    {formatBDT(product.price)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-sm text-[#73736E] line-through">
                      {formatBDT(product.compareAtPrice)}
                    </span>
                  )}
                  <span
                    className={`text-xs font-medium ${
                      product.inStock ? 'text-[#0F4C3A]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {product.inStock ? 'In Stock · Ready to Ship' : 'Currently Out of Stock'}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#52524E]">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-3 border-y border-[#E5E5E2] py-3 text-xs">
                <div>
                  <span className="block text-[#73736E]">Fabric</span>
                  <span className="font-medium text-[#141413]">{product.fabric}</span>
                </div>
                <div>
                  <span className="block text-[#73736E]">Silhouette</span>
                  <span className="font-medium text-[#141413]">{product.fit}</span>
                </div>
              </div>

              {/* Color Selection */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#52524E]">Color</span>
                  <span className="font-medium text-[#141413]">
                    {selectedColor.name}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((color, idx) => {
                    const active = idx === selectedColorIndex;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColorIndex(idx)}
                        aria-label={`Select color ${color.name}`}
                        aria-pressed={active}
                        className={`flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#1B365D] bg-[#F3F6FA] text-[#1B365D]'
                            : 'border-[#D4D4CE] bg-white text-[#52524E] hover:border-[#141413]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/20"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection + Size Guide */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#52524E]">Select Size</span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#1B365D] hover:underline"
                  >
                    <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide (Inches)'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => {
                    const active = size === selectedSize;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={active}
                        className={`h-10 cursor-pointer rounded-lg border text-sm font-semibold transition-colors ${
                          active
                            ? 'border-[#1B365D] bg-[#1B365D] text-white'
                            : 'border-[#D4D4CE] bg-white text-[#141413] hover:border-[#141413]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                {showSizeGuide && (
                  <div className="mt-2 overflow-hidden rounded-lg border border-[#E5E5E2] bg-[#F8F9FA] p-3">
                    <table className="w-full text-left text-xs tabular-nums">
                      <thead>
                        <tr className="border-b border-[#E5E5E2] text-[#52524E]">
                          <th className="pb-1.5 font-medium">Size</th>
                          <th className="pb-1.5 font-medium">Chest</th>
                          <th className="pb-1.5 font-medium">Length</th>
                          <th className="pb-1.5 font-medium">Shoulder</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E5E2]">
                        {(Object.keys(SIZE_CHART) as GarmentSize[]).map((sz) => (
                          <tr
                            key={sz}
                            className={sz === selectedSize ? 'font-semibold text-[#1B365D]' : 'text-[#141413]'}
                          >
                            <td className="py-1.5">{sz}</td>
                            <td className="py-1.5">{SIZE_CHART[sz].chest}</td>
                            <td className="py-1.5">{SIZE_CHART[sz].length}</td>
                            <td className="py-1.5">{SIZE_CHART[sz].shoulder}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

            {/* Quantity & Primary Purchase Actions */}
            <div className="space-y-3 border-t border-[#E5E5E2] pt-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 items-center rounded-lg border border-[#D4D4CE] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-[#52524E] hover:text-[#141413]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-[#52524E] hover:text-[#141413]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() =>
                    onAddToBag(
                      product,
                      selectedSize,
                      selectedColor.name,
                      selectedColor.hex,
                      quantity
                    )
                  }
                  className={`h-11 flex-1 rounded-lg px-5 text-sm font-semibold whitespace-nowrap transition-colors ${
                    product.inStock
                      ? 'cursor-pointer bg-[#1B365D] text-white hover:bg-[#142947]'
                      : 'cursor-not-allowed bg-[#E5E5E2] text-[#73736E]'
                  }`}
                >
                  {product.inStock
                    ? `Add to Bag · ${formatBDT(product.price * quantity)}`
                    : 'Out of Stock'}
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() =>
                    onBuyNow(
                      product,
                      selectedSize,
                      selectedColor.name,
                      selectedColor.hex,
                      quantity
                    )
                  }
                  className={`flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-colors ${
                    product.inStock
                      ? 'cursor-pointer border-[#141413] bg-white text-[#141413] hover:bg-[#F8F9FA]'
                      : 'cursor-not-allowed border-[#E5E5E2] bg-[#F8F9FA] text-[#73736E]'
                  }`}
                >
                  <Check className="h-4 w-4 text-[#0F4C3A]" aria-hidden="true" />
                  <span>Order Now (COD)</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product)}
                  aria-label={
                    isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'
                  }
                  aria-pressed={isWishlisted}
                  className={`inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium whitespace-nowrap transition-colors ${
                    isWishlisted
                      ? 'border-[#FCA5A5] bg-[#FEF2F2] text-[#B91C1C]'
                      : 'border-[#D4D4CE] bg-white text-[#141413] hover:border-[#141413]'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isWishlisted ? 'fill-[#B91C1C] text-[#B91C1C]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isWishlisted ? 'Saved' : 'Wishlist'}</span>
                </button>
              </div>

              {/* WhatsApp Order & Share Row */}
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={`https://wa.me/8801970085954?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 text-xs font-semibold text-[#166534] transition-colors hover:bg-[#DCFCE7]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyShare}
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#D4D4CE] bg-white px-3 text-xs font-medium text-[#141413] hover:border-[#141413]"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copiedShare ? 'Copied Link' : 'Share'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews & Fit Feedback Section */}
        <div className="border-t border-[#E5E5E2] bg-[#F8F9FA] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-bold text-[#141413]">
                Verified Customer Reviews ({product.reviews.length})
              </h3>
              <p className="text-xs text-[#52524E]">
                Average rating {product.rating.toFixed(1)} / 5.0 · Most buyers report{' '}
                <span className="font-medium text-[#141413]">True to Size</span> fit
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="h-9 cursor-pointer rounded-lg border border-[#D4D4CE] bg-white px-3.5 text-xs font-medium text-[#141413] hover:border-[#1B365D]"
            >
              {showReviewForm ? 'Cancel' : 'Write a Review'}
            </button>
          </div>

          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              className="mt-4 space-y-3 rounded-xl border border-[#E5E5E2] bg-white p-4"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Your Name"
                  aria-label="Reviewer name"
                  className="h-9 rounded-lg border border-[#D4D4CE] px-3 text-xs focus:border-[#1B365D] focus:outline-none"
                />
                <input
                  type="text"
                  value={reviewerLocation}
                  onChange={(e) => setReviewerLocation(e.target.value)}
                  placeholder="Area / City (e.g. Banani, Dhaka)"
                  aria-label="Reviewer location"
                  className="h-9 rounded-lg border border-[#D4D4CE] px-3 text-xs focus:border-[#1B365D] focus:outline-none"
                />
                <div className="flex gap-2">
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    aria-label="Star rating"
                    className="h-9 flex-1 rounded-lg border border-[#D4D4CE] px-2 text-xs focus:border-[#1B365D] focus:outline-none"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                  </select>
                  <select
                    value={fitFeedback}
                    onChange={(e) =>
                      setFitFeedback(e.target.value as ProductReview['fitFeedback'])
                    }
                    aria-label="Fit feedback"
                    className="h-9 flex-1 rounded-lg border border-[#D4D4CE] px-2 text-xs focus:border-[#1B365D] focus:outline-none"
                  >
                    <option value="True to Size">True to Size</option>
                    <option value="Tailored Slim">Tailored Slim</option>
                    <option value="Relaxed Fit">Relaxed Fit</option>
                  </select>
                </div>
              </div>
              <textarea
                rows={2}
                required
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your thoughts on fabric, stitching, and fit..."
                aria-label="Review comment"
                className="w-full rounded-lg border border-[#D4D4CE] p-2.5 text-xs focus:border-[#1B365D] focus:outline-none"
              />
              <button
                type="submit"
                className="h-9 cursor-pointer rounded-lg bg-[#1B365D] px-4 text-xs font-semibold text-white hover:bg-[#142947]"
              >
                Submit Review
              </button>
            </form>
          )}

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {product.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl border border-[#E5E5E2] bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#141413]">
                    {rev.author} · {rev.location}
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-semibold text-[#141413] tabular-nums">
                    <Star className="h-3 w-3 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                    {rev.rating}.0
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#52524E]">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <p className="mt-2 text-[11px] text-[#73736E]">
                  Fit: {rev.fitFeedback} · {rev.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
