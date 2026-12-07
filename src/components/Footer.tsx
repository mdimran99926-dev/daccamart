import { Settings2 } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import { CategoryKey, Language } from '../types/store';

interface FooterProps {
  language: Language;
  onSelectCategory: (cat: CategoryKey) => void;
  onOpenTrackOrder: () => void;
  onOpenProfile: () => void;
  onOpenBundleBuilder: () => void;
  onOpenAdmin: () => void;
}

export function Footer({
  language,
  onSelectCategory,
  onOpenTrackOrder,
  onOpenProfile,
  onOpenBundleBuilder,
  onOpenAdmin,
}: FooterProps) {
  const t = TRANSLATIONS[language];

  const scrollToCollection = (cat: CategoryKey) => {
    onSelectCategory(cat);
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-[#E5E5E2] bg-[#141413] text-[#E5E5E2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-display text-lg font-bold text-white">DaccaMart</p>
            <p className="text-xs leading-relaxed text-[#A3A39E]">
              House 30, Ulon Road, Rampura
              <br />
              Dhaka-1219, Bangladesh
            </p>
            <p className="text-xs text-[#A3A39E]">
              Hotline: +880 1970-085954
              <br />
              support@daccamart.com
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Shop Categories
            </h3>
            <ul className="space-y-2 text-xs text-[#A3A39E]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('solid-shirts')}
                  className="cursor-pointer hover:text-white"
                >
                  Signature Solid Shirts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('stripe-shirts')}
                  className="cursor-pointer hover:text-white"
                >
                  Bengal Stripe Editions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('polos')}
                  className="cursor-pointer hover:text-white"
                >
                  Half-Sleeve Polos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToCollection('hoodies')}
                  className="cursor-pointer hover:text-white"
                >
                  Hoodies &amp; Sweatshirts
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Customer Care
            </h3>
            <ul className="space-y-2 text-xs text-[#A3A39E]">
              <li>
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="cursor-pointer hover:text-white"
                >
                  My Profile &amp; Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTrackOrder}
                  className="cursor-pointer hover:text-white"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBundleBuilder}
                  className="cursor-pointer hover:text-white"
                >
                  3-Piece Bundle Builder
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Promo Codes
            </h3>
            <p className="text-xs leading-relaxed text-[#A3A39E]">
              Use <span className="font-mono text-white">WELCOME10</span> for 10% off
              your first order or <span className="font-mono text-white">DHAKA100</span>{' '}
              for ৳100 instant credit.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A3A39E] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} DaccaMart Apparel. All rights reserved.</p>
            <p>Prices listed in BDT (৳) · Free delivery on orders over ৳1,500</p>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
          >
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.adminCta}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
