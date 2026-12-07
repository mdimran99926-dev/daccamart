import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { TRANSLATIONS } from '../i18n/translations';
import { Language } from '../types/store';

interface HeroSectionProps {
  language: Language;
  onShopNow: () => void;
  onTrackOrder: () => void;
}

const SERVICE_HIGHLIGHTS: Record<Language, { title: string; detail: string }[]> = {
  en: [
    {
      title: 'Cash on Delivery',
      detail: 'Pay at your doorstep across all 64 districts',
    },
    {
      title: 'Free Shipping Over ৳1,500',
      detail: '24–48 hr Dhaka dispatch · 3–5 days nationwide',
    },
    {
      title: '3-Day Easy Exchange',
      detail: 'Hassle-free size swap from Rampura hub',
    },
    {
      title: 'Export-Grade Cotton',
      detail: 'Combed ring-spun oxford, poplin & piqué',
    },
  ],
  bn: [
    {
      title: 'ক্যাশ অন ডেলিভারি',
      detail: 'সারাদেশের ৬৪ জেলায় হোম ডেলিভারি সুবিধা',
    },
    {
      title: '৳১,৫০০+ অর্ডারে ফ্রি শিপিং',
      detail: 'ঢাকায় ২৪–৪৮ ঘণ্টা · সারাদেশে ৩–৫ দিন',
    },
    {
      title: '৩ দিনে সহজ সাইজ এক্সচেঞ্জ',
      detail: 'রামপুরা হাব থেকে ঝামেলামুক্ত সাইজ পরিবর্তন',
    },
    {
      title: 'এক্সপোর্ট-গ্রেড কটন',
      detail: 'কম্বড রিং-স্পান অক্সফোর্ড, পপলিন ও পিকে',
    },
  ],
};

export function HeroSection({ language, onShopNow, onTrackOrder }: HeroSectionProps) {
  const t = TRANSLATIONS[language];
  const highlights = SERVICE_HIGHLIGHTS[language];

  return (
    <section id="top" className="border-b border-[#E5E5E2] bg-white">
      <div className="mx-auto max-w-6xl lg:px-8 lg:py-16">
        <div className="relative flex min-h-[460px] flex-col justify-end overflow-hidden sm:min-h-[520px] lg:grid lg:min-h-0 lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:overflow-visible">
          {/* Editorial Photography (Edge-to-edge backdrop on mobile, right column on desktop) */}
          <div className="absolute inset-0 h-full w-full bg-[#F1F1EE] lg:static lg:order-2 lg:col-span-6">
            <div className="relative h-full w-full overflow-hidden lg:min-h-[380px] lg:rounded-xl lg:border lg:border-[#E5E5E2]">
              <img
                src={HERO_IMAGE}
                alt="Man wearing a tailored slate-navy cotton shirt in a sunlit studio"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[center_18%]"
              />
              {/* Mobile Contrast Scrim for Overlaid Text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/15 lg:hidden"
              />
              {/* Desktop Featured Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 lg:block">
                <p className="text-xs font-medium tracking-wider text-white/85 uppercase">
                  {t.featuredCaption}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  Slate Navy Oxford Shirt — ৳920
                </p>
              </div>
            </div>
          </div>

          {/* Campaign Copy (Overlaid on photo on mobile, left column on desktop) */}
          <div className="relative z-10 flex flex-col justify-between gap-6 px-4 pt-44 pb-7 text-white sm:px-6 sm:pt-52 sm:pb-8 lg:order-1 lg:col-span-6 lg:gap-8 lg:px-0 lg:py-4 lg:text-[#141413]">
            <div className="space-y-3.5 sm:space-y-4 lg:space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider text-white/85 uppercase lg:text-[#52524E]">
                <span>{t.heroKickerA}</span>
                <span aria-hidden="true">·</span>
                <span>{t.heroKickerB}</span>
              </div>

              <h1
                className="font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-4xl lg:text-[52px] lg:leading-[1.08] lg:text-[#141413]"
                style={{ textWrap: 'balance' }}
              >
                {t.heroTitle}
              </h1>

              <p className="max-w-lg text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg lg:text-[#52524E]">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onShopNow}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#141413] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F1F1EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:bg-[#1B365D] lg:px-6 lg:text-white lg:hover:bg-[#142947] lg:focus-visible:outline-[#1B365D]"
              >
                <span>{t.heroCtaPrimary}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onTrackOrder}
                className="inline-flex h-11 cursor-pointer items-center rounded-lg border border-white/45 bg-black/35 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-xs whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-black/55 lg:border-[#D4D4CE] lg:bg-white lg:px-5 lg:text-[#141413] lg:backdrop-blur-none lg:hover:border-[#141413] lg:hover:bg-[#F8F9FA]"
              >
                {t.heroCtaSecondary}
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Service Guarantee Strip */}
        <div className="grid grid-cols-2 gap-4 border-t border-[#E5E5E2] px-4 py-6 sm:px-6 lg:mt-10 lg:grid-cols-4 lg:gap-8 lg:px-0 lg:pt-8 lg:pb-0">
          {highlights.map((item) => (
            <div key={item.title} className="space-y-1">
              <h2 className="font-display text-sm font-semibold text-[#141413]">
                {item.title}
              </h2>
              <p className="text-xs leading-relaxed text-[#52524E] sm:text-sm">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
