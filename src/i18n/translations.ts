import { Language } from '../types/store';

export interface TranslationDict {
  promoPrefix: string;
  promoMid: string;
  navCollection: string;
  navPolos: string;
  navShirts: string;
  navHoodies: string;
  navTrackOrder: string;
  bagLabel: string;
  heroKickerA: string;
  heroKickerB: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  featuredCaption: string;
  catalogKicker: string;
  catalogTitle: string;
  searchPlaceholder: string;
  sortFeatured: string;
  sortLowHigh: string;
  sortHighLow: string;
  bundleCta: string;
  adminCta: string;
  showingCount: (n: number) => string;
  addToBag: string;
  outOfStock: string;
  details: string;
  recentlyViewedTitle: string;
  clear: string;
  mobileHome: string;
  mobileBag: string;
  mobileTrack: string;
  mobileProfile: string;
  catAll: string;
  catSolidShirts: string;
  catStripeShirts: string;
  catPolos: string;
  catHoodies: string;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    promoPrefix: 'Free nationwide delivery on orders over ৳1,500 · Use code',
    promoMid: 'for 10% off',
    navCollection: 'Collection',
    navPolos: 'Polos',
    navShirts: 'Shirts',
    navHoodies: 'Hoodies',
    navTrackOrder: 'Track Order',
    bagLabel: 'Bag',
    heroKickerA: 'Dhaka Menswear House',
    heroKickerB: 'Winter & Everyday Edit',
    heroTitle: 'Tailored Menswear Built for Everyday Dhaka.',
    heroSubtitle:
      'Export-grade solid oxford shirts, signature Bengal stripe poplins, mercerized half-sleeve polos, and 340 GSM winter fleece — priced honestly in BDT with nationwide Cash on Delivery.',
    heroCtaPrimary: 'Shop Signature Collection',
    heroCtaSecondary: 'Track Existing Order',
    featuredCaption: 'Featured Look · Dhaka Showroom',
    catalogKicker: 'Curated Menswear Catalog',
    catalogTitle: 'Featured Collection',
    searchPlaceholder: 'Search shirts, polos, hoodies...',
    sortFeatured: 'Featured First',
    sortLowHigh: 'Price: Low to High',
    sortHighLow: 'Price: High to Low',
    bundleCta: '3-Piece Bundle · ৳2,499',
    adminCta: 'Demo Admin',
    showingCount: (n) => `Showing ${n} ${n === 1 ? 'item' : 'items'}`,
    addToBag: 'Add to Bag',
    outOfStock: 'Sold Out',
    details: 'Details',
    recentlyViewedTitle: 'Recently Viewed',
    clear: 'Clear',
    mobileHome: 'Home',
    mobileBag: 'Bag',
    mobileTrack: 'Track',
    mobileProfile: 'Profile',
    catAll: 'All Pieces',
    catSolidShirts: 'Solid Shirts',
    catStripeShirts: 'Stripe Editions',
    catPolos: 'Half-Sleeve Polos',
    catHoodies: 'Hoodies & Sweats',
  },
  bn: {
    promoPrefix: '৳১,৫০০+ অর্ডারে সারাদেশে ফ্রি ডেলিভারি · প্রোমো কোড',
    promoMid: 'ব্যবহারে ১০% ছাড়',
    navCollection: 'কালেকশন',
    navPolos: 'পোলো',
    navShirts: 'শার্ট',
    navHoodies: 'হুডি',
    navTrackOrder: 'অর্ডার ট্র্যাক',
    bagLabel: 'ব্যাগ',
    heroKickerA: 'ঢাকা মেন্সওয়্যার হাউস',
    heroKickerB: 'উইন্টার ও এভরিডে এডিট',
    heroTitle: 'প্রতিদিনের ঢাকার জন্য নিখুঁত টেইলর্ড মেন্সওয়্যার।',
    heroSubtitle:
      'এক্সপোর্ট-গ্রেড সলিড অক্সফোর্ড শার্ট, সিগনেচার স্ট্রাইপ পপলিন, মার্সারাইজড পোলো এবং ৩৪০ জিএসএম ফ্লিস হুডি — সঠিক টাকায় সারাদেশে ক্যাশ অন ডেলিভারিতে।',
    heroCtaPrimary: 'কালেকশন দেখুন',
    heroCtaSecondary: 'অর্ডার ট্র্যাক করুন',
    featuredCaption: 'ফিচার্ড লুক · ঢাকা শোরুম',
    catalogKicker: 'নির্বাচিত মেন্সওয়্যার ক্যাটালগ',
    catalogTitle: 'ফিচার্ড কালেকশন',
    searchPlaceholder: 'শার্ট, পোলো, হুডি খুঁজুন...',
    sortFeatured: 'জনপ্রিয় প্রথম',
    sortLowHigh: 'দাম: কম থেকে বেশি',
    sortHighLow: 'দাম: বেশি থেকে কম',
    bundleCta: '৩ পিস বান্ডেল · ৳২,৪৯৯',
    adminCta: 'ডেমো অ্যাডমিন',
    showingCount: (n) => `${n}টি পণ্য দেখানো হচ্ছে`,
    addToBag: 'ব্যাগে যোগ করুন',
    outOfStock: 'স্টক শেষ',
    details: 'বিস্তারিত',
    recentlyViewedTitle: 'সম্প্রতি দেখা পণ্য',
    clear: 'মুছুন',
    mobileHome: 'হোম',
    mobileBag: 'ব্যাগ',
    mobileTrack: 'ট্র্যাক',
    mobileProfile: 'প্রোফাইল',
    catAll: 'সব পণ্য',
    catSolidShirts: 'সলিড শার্ট',
    catStripeShirts: 'স্ট্রাইপ শার্ট',
    catPolos: 'হাফ-স্লিভ পোলো',
    catHoodies: 'হুডি ও সোয়েটশার্ট',
  },
};
