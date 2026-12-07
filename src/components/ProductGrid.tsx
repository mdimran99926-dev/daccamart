import {
  Heart,
  Layers,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { formatBDT } from '../data/products';
import { TRANSLATIONS } from '../i18n/translations';
import {
  CategoryKey,
  GarmentSize,
  Language,
  Product,
  SortOption,
} from '../types/store';
import { ProductVisual } from './GarmentIllustration';

interface ProductGridProps {
  products: Product[];
  recentlyViewed: Product[];
  activeCategory: CategoryKey;
  searchQuery: string;
  sortBy: SortOption;
  wishlistIds: string[];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onCategoryChange: (cat: CategoryKey) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: SortOption) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: GarmentSize) => void;
  onToggleWishlist: (product: Product) => void;
  onClearRecentlyViewed: () => void;
  onOpenBundleBuilder: () => void;
}

export function ProductGrid({
  products,
  recentlyViewed,
  activeCategory,
  searchQuery,
  sortBy,
  wishlistIds,
  language,
  onLanguageChange,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
  onQuickAdd,
  onToggleWishlist,
  onClearRecentlyViewed,
  onOpenBundleBuilder,
}: ProductGridProps) {
  const [cardSizes, setCardSizes] = useState<Record<string, GarmentSize>>({});
  const t = TRANSLATIONS[language];

  const categoryTabs: { key: CategoryKey; label: string }[] = [
    { key: 'all', label: t.catAll },
    { key: 'solid-shirts', label: t.catSolidShirts },
    { key: 'stripe-shirts', label: t.catStripeShirts },
    { key: 'polos', label: t.catPolos },
    { key: 'hoodies', label: t.catHoodies },
  ];

  const getSelectedSize = (product: Product): GarmentSize => {
    const saved = cardSizes[product.id];
    if (saved && product.sizes.includes(saved)) return saved;
    return product.sizes.includes('L') ? 'L' : product.sizes[0];
  };

  return (
    <section
      id="collection"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      {/* Section Header + Language & Bundle / Admin Toolbar */}
      <div className="flex flex-col gap-5 border-b border-[#E5E5E2] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wider text-[#52524E] uppercase">
            {t.catalogKicker}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#141413] sm:text-3xl">
            {t.catalogTitle}
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {/* Search */}
          <div className="relative min-w-[200px] sm:w-56">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#73736E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label="Search menswear catalog"
              className="h-10 w-full rounded-lg border border-[#D4D4CE] bg-white pr-8 pl-9 text-sm text-[#141413] placeholder:text-[#73736E] focus:border-[#1B365D] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#73736E] hover:text-[#141413]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative flex items-center">
            <SlidersHorizontal
              className="pointer-events-none absolute left-3 h-4 w-4 text-[#73736E]"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-10 w-full cursor-pointer rounded-lg border border-[#D4D4CE] bg-white pr-8 pl-9 text-sm font-medium text-[#141413] focus:border-[#1B365D] focus:outline-none sm:w-auto"
            >
              <option value="featured">{t.sortFeatured}</option>
              <option value="price-asc">{t.sortLowHigh}</option>
              <option value="price-desc">{t.sortHighLow}</option>
            </select>
          </div>

          {/* EN / বাংলা Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex h-10 items-center self-start rounded-lg bg-[#ECECE8] p-1"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`h-8 cursor-pointer rounded-md px-2.5 text-xs font-semibold transition-colors ${
                language === 'en'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#52524E] hover:text-[#141413]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              aria-pressed={language === 'bn'}
              className={`h-8 cursor-pointer rounded-md px-2.5 text-xs font-semibold transition-colors ${
                language === 'bn'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#52524E] hover:text-[#141413]'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs + Bundle Builder + Demo Admin Actions */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter by product category"
          className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#ECECE8] p-1"
        >
          {categoryTabs.map((tab) => {
            const active = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab.key)}
                className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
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

        <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
          <button
            type="button"
            onClick={onOpenBundleBuilder}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#1B365D] bg-[#F3F6FA] px-3 text-xs font-semibold text-[#1B365D] whitespace-nowrap transition-colors hover:bg-[#1B365D] hover:text-white"
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.bundleCta}</span>
          </button>

          <p className="text-xs font-medium text-[#52524E] tabular-nums">
            {t.showingCount(products.length)}
          </p>
        </div>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="mt-10 rounded-xl border border-[#E5E5E2] bg-white px-6 py-14 text-center">
          <p className="font-display text-lg font-semibold text-[#141413]">
            No garments matched your filter
          </p>
          <p className="mt-1.5 text-sm text-[#52524E]">
            Try clearing your search term or switching back to all pieces.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              onSearchChange('');
            }}
            className="mt-5 inline-flex h-10 cursor-pointer items-center rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-medium text-white hover:bg-[#142947]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {products.map((product) => {
            const discountPct =
              product.compareAtPrice && product.compareAtPrice > product.price
                ? Math.round(
                    ((product.compareAtPrice - product.price) /
                      product.compareAtPrice) *
                      100
                  )
                : null;

            const isWishlisted = wishlistIds.includes(product.id);
            const chosenSize = getSelectedSize(product);

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E5E5E2] bg-white transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(17,24,39,0.06)]"
              >
                <div>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
                    >
                      <ProductVisual
                        src={product.image}
                        alt={product.name}
                        garmentKind={product.garmentKind}
                        primaryHex={product.primaryHex}
                        accentHex={product.accentHex}
                        pattern={product.pattern}
                        className="aspect-[4/3] w-full border-b border-[#E5E5E2]"
                        imgClassName="transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      aria-pressed={isWishlisted}
                      className={`absolute top-2.5 right-2.5 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border bg-white/95 shadow-xs backdrop-blur-xs transition-transform duration-150 active:scale-95 sm:top-3 sm:right-3 sm:h-10 sm:w-10 ${
                        isWishlisted
                          ? 'border-[#FCA5A5] text-[#B91C1C]'
                          : 'border-[#E5E5E2] text-[#52524E] hover:border-[#141413] hover:text-[#141413]'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 transition-colors duration-150 sm:h-[18px] sm:w-[18px] ${
                          isWishlisted ? 'fill-[#B91C1C] text-[#B91C1C]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="p-3 pb-2 sm:p-5 sm:pb-3">
                    <div className="flex items-center justify-between gap-1.5 text-[10px] text-[#52524E] sm:gap-2 sm:text-xs">
                      <span className="truncate font-medium tracking-wider uppercase">
                        {product.collectionLabel}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-0.5 font-medium text-[#141413] tabular-nums">
                        <Star
                          className="h-3 w-3 fill-[#D97706] text-[#D97706]"
                          aria-hidden="true"
                        />
                        {product.rating.toFixed(1)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="mt-1 block w-full cursor-pointer text-left sm:mt-1.5"
                    >
                      <h3 className="line-clamp-2 font-display text-sm leading-snug font-semibold text-[#141413] group-hover:text-[#1B365D] sm:text-base">
                        {product.name}
                      </h3>
                    </button>

                    <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5 tabular-nums sm:mt-2 sm:gap-2.5">
                      <span className="text-sm font-semibold text-[#141413] sm:text-[15px]">
                        {formatBDT(product.price)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-[11px] text-[#73736E] line-through sm:text-xs">
                          {formatBDT(product.compareAtPrice)}
                        </span>
                      )}
                      {discountPct && (
                        <span className="hidden text-xs font-medium text-[#0F4C3A] sm:inline">
                          Save {discountPct}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Quick Size Picker + Actions */}
                <div className="flex flex-col gap-2.5 px-3 pt-1 pb-3 sm:px-5 sm:pb-5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      role="group"
                      aria-label={`Quick size for ${product.name}`}
                      className="flex items-center gap-1"
                    >
                      {product.sizes.map((size) => {
                        const active = chosenSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setCardSizes((prev) => ({
                                ...prev,
                                [product.id]: size,
                              }))
                            }
                            aria-pressed={active}
                            className={`h-7 min-w-[28px] cursor-pointer rounded border px-1.5 text-[11px] font-semibold transition-colors ${
                              active
                                ? 'border-[#1B365D] bg-[#1B365D] text-white'
                                : 'border-[#D4D4CE] bg-white text-[#52524E] hover:border-[#141413] hover:text-[#141413]'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>

                    <div className="hidden items-center gap-1 sm:flex" aria-label="Available colors">
                      {product.colors.slice(0, 3).map((c) => (
                        <span
                          key={c.name}
                          title={c.name}
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="hidden h-9 cursor-pointer rounded-md border border-[#D4D4CE] px-3 text-xs font-medium text-[#141413] whitespace-nowrap shrink-0 transition-colors hover:border-[#141413] sm:inline-flex sm:items-center"
                    >
                      {t.details}
                    </button>
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => onQuickAdd(product, chosenSize)}
                      className={`h-9 flex-1 rounded-md px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                        product.inStock
                          ? 'cursor-pointer bg-[#1B365D] text-white hover:bg-[#142947]'
                          : 'cursor-not-allowed bg-[#E5E5E2] text-[#73736E]'
                      }`}
                    >
                      {product.inStock
                        ? `${t.addToBag} (${chosenSize})`
                        : t.outOfStock}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Recently Viewed Compact Strip */}
      {recentlyViewed.length > 0 && (
        <div className="mt-14 border-t border-[#E5E5E2] pt-8">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#141413] sm:text-lg">
              {t.recentlyViewedTitle}
            </h3>
            <button
              type="button"
              onClick={onClearRecentlyViewed}
              className="cursor-pointer text-xs font-medium text-[#52524E] hover:text-[#141413] hover:underline"
            >
              {t.clear}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {recentlyViewed.slice(0, 4).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E5E5E2] bg-white p-2.5 text-left transition-colors hover:border-[#1B365D]"
              >
                <ProductVisual
                  src={item.image}
                  alt={item.name}
                  garmentKind={item.garmentKind}
                  primaryHex={item.primaryHex}
                  accentHex={item.accentHex}
                  pattern={item.pattern}
                  className="h-14 w-16 shrink-0 rounded-lg border border-[#E5E5E2]"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-semibold text-[#141413]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#1B365D] tabular-nums">
                    {formatBDT(item.price)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
