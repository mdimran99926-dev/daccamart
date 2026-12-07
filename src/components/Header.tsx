import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { CategoryKey, Language } from '../types/store';

interface HeaderProps {
  bagCount: number;
  language: Language;
  onSelectCategory: (category: CategoryKey) => void;
  onOpenTrackOrder: () => void;
  onOpenBag: () => void;
}

export function Header({
  bagCount,
  language,
  onSelectCategory,
  onOpenTrackOrder,
  onOpenBag,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const handleCategoryClick = (category: CategoryKey) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const catalog = document.getElementById('collection');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E2] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B365D]"
        >
          DaccaMart
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524E]"
        >
          <button
            type="button"
            onClick={() => handleCategoryClick('all')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4"
          >
            {t.navCollection}
          </button>
          <button
            type="button"
            onClick={() => handleCategoryClick('polos')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4"
          >
            {t.navPolos}
          </button>
          <button
            type="button"
            onClick={() => handleCategoryClick('solid-shirts')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4"
          >
            {t.navShirts}
          </button>
          <button
            type="button"
            onClick={() => handleCategoryClick('hoodies')}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4"
          >
            {t.navHoodies}
          </button>
          <button
            type="button"
            onClick={onOpenTrackOrder}
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141413] hover:underline underline-offset-4"
          >
            {t.navTrackOrder}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#142947] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              {t.bagLabel} ({bagCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E5E5E2] text-[#141413] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E5E5E2] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleCategoryClick('all')}
              className="flex h-11 items-center px-2 text-left text-sm font-medium text-[#141413] hover:bg-[#F8F9FA]"
            >
              {t.navCollection}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick('polos')}
              className="flex h-11 items-center px-2 text-left text-sm font-medium text-[#141413] hover:bg-[#F8F9FA]"
            >
              {t.navPolos}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick('solid-shirts')}
              className="flex h-11 items-center px-2 text-left text-sm font-medium text-[#141413] hover:bg-[#F8F9FA]"
            >
              {t.navShirts}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick('hoodies')}
              className="flex h-11 items-center px-2 text-left text-sm font-medium text-[#141413] hover:bg-[#F8F9FA]"
            >
              {t.navHoodies}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrackOrder();
              }}
              className="flex h-11 items-center px-2 text-left text-sm font-medium text-[#1B365D] hover:bg-[#F8F9FA]"
            >
              {t.navTrackOrder}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
