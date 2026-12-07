/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AdminModal } from './components/AdminModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ComboBuilderModal } from './components/ComboBuilderModal';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileBottomNav, MobileTabKey } from './components/MobileBottomNav';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { ProductGrid } from './components/ProductGrid';
import { ProductModal } from './components/ProductModal';
import {
  CustomerProfile,
  DEMO_PROFILE,
  ProfileModal,
  ProfileSectionTab,
} from './components/ProfileModal';
import { PRODUCTS, SEEDED_ORDERS } from './data/products';
import { TRANSLATIONS } from './i18n/translations';
import {
  CartItem,
  CategoryKey,
  GarmentSize,
  Language,
  OrderRecord,
  OrderStage,
  Product,
  ProductReview,
  SortOption,
} from './types/store';

const CART_STORAGE_KEY = 'daccamart_cart_v1';
const ORDERS_STORAGE_KEY = 'daccamart_orders_v1';
const PROFILE_STORAGE_KEY = 'daccamart_profile_v1';
const WISHLIST_STORAGE_KEY = 'daccamart_wishlist_v1';
const PRODUCTS_STORAGE_KEY = 'daccamart_products_v1';
const RECENT_STORAGE_KEY = 'daccamart_recent_v1';
const LANG_STORAGE_KEY = 'daccamart_lang_v1';

const DEFAULT_WISHLIST_IDS = ['navy-oxford-solid', 'forest-pique-polo'];

function normalizeImagePath(image?: string): string | undefined {
  if (!image) return image;
  return image.startsWith('/src/assets/images/') ? image.slice(1) : image;
}

function loadStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return parsed.map((item) => ({ ...item, image: normalizeImagePath(item.image) }));
  } catch {
    return [];
  }
}

function loadStoredOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return SEEDED_ORDERS;
    const parsed = (JSON.parse(raw) as OrderRecord[]).map((ord) => ({
      ...ord,
      items: ord.items.map((item) => ({
        ...item,
        image: normalizeImagePath(item.image),
      })),
    }));
    const existingIds = new Set(parsed.map((o) => o.orderId));
    const missingSeeded = SEEDED_ORDERS.filter((s) => !existingIds.has(s.orderId));
    return [...parsed, ...missingSeeded];
  } catch {
    return SEEDED_ORDERS;
  }
}

function loadStoredProfile(): CustomerProfile {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEMO_PROFILE;
    const parsed = JSON.parse(raw) as Partial<CustomerProfile>;
    return {
      ...DEMO_PROFILE,
      ...parsed,
      name: parsed.name?.trim() ? parsed.name : DEMO_PROFILE.name,
      email: parsed.email?.trim() ? parsed.email : DEMO_PROFILE.email,
      phone: parsed.phone?.trim() ? parsed.phone : DEMO_PROFILE.phone,
      address: parsed.address?.trim() ? parsed.address : DEMO_PROFILE.address,
    };
  } catch {
    return DEMO_PROFILE;
  }
}

function loadStoredWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw === null) return DEFAULT_WISHLIST_IDS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : DEFAULT_WISHLIST_IDS;
  } catch {
    return DEFAULT_WISHLIST_IDS;
  }
}

function loadStoredProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return PRODUCTS;
    const parsed = JSON.parse(raw) as Product[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed.map((p) => ({ ...p, image: normalizeImagePath(p.image) }))
      : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

function loadStoredRecent(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

function loadStoredLanguage(): Language {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    return raw === 'bn' ? 'bn' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [promoBannerVisible, setPromoBannerVisible] = useState(true);
  const [language, setLanguage] = useState<Language>(loadStoredLanguage);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [products, setProducts] = useState<Product[]>(loadStoredProducts);
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [orders, setOrders] = useState<OrderRecord[]>(loadStoredOrders);
  const [profile, setProfile] = useState<CustomerProfile>(loadStoredProfile);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadStoredWishlist);
  const [recentIds, setRecentIds] = useState<string[]>(loadStoredRecent);
  const [promoCode, setPromoCode] = useState('');

  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [bundleOpen, setBundleOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [profileInitialTab, setProfileInitialTab] = useState<ProfileSectionTab>('all');
  const [trackerOrderId, setTrackerOrderId] = useState('DM-1024');
  const [toast, setToast] = useState<{
    message: string;
    action?: 'bag' | 'wishlist';
  } | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentIds]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? null,
    [products, selectedProductId]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const catMatch =
        activeCategory === 'all' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.collectionLabel.toLowerCase().includes(q) ||
        item.fabric.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => a.featuredRank - b.featuredRank);
  }, [products, activeCategory, searchQuery, sortBy]);

  const recentlyViewedProducts = useMemo(
    () =>
      recentIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [recentIds, products]
  );

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const openProductModal = (product: Product) => {
    setSelectedProductId(product.id);
    setRecentIds((prev) => [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 6));
  };

  const addItemToCart = (
    product: Product,
    size: GarmentSize | 'Bundle',
    colorName: string,
    colorHex: string,
    quantity: number
  ) => {
    const key = `${product.id}-${size}-${colorName}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(10, i.quantity + quantity) } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          collectionLabel: product.collectionLabel,
          price: product.price,
          image: product.image,
          garmentKind: product.garmentKind,
          primaryHex: product.primaryHex,
          accentHex: product.accentHex,
          pattern: product.pattern,
          size,
          color: colorName,
          colorHex,
          quantity,
        },
      ];
    });
  };

  const wishlistProducts = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  const toggleWishlist = (product: Product) => {
    const exists = wishlistIds.includes(product.id);
    if (exists) {
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      setToast({
        message: `Removed ${product.name} from Wishlist`,
      });
    } else {
      setWishlistIds((prev) => (prev.includes(product.id) ? prev : [product.id, ...prev]));
      setToast({
        message: `Saved ${product.name} to Wishlist`,
        action: 'wishlist',
      });
    }
  };

  const removeWishlistById = (productId: string) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
  };

  const handleQuickAdd = (product: Product, chosenSize?: GarmentSize) => {
    if (!product.inStock) return;
    const sizeToUse: GarmentSize =
      chosenSize && product.sizes.includes(chosenSize)
        ? chosenSize
        : product.sizes.includes('L')
          ? 'L'
          : product.sizes[0];
    const defaultColor = product.colors[0];
    addItemToCart(product, sizeToUse, defaultColor.name, defaultColor.hex, 1);
    setToast({
      message: `Added ${product.name} (${sizeToUse}) to Bag`,
      action: 'bag',
    });
  };

  const handleAddBundleToBag = (bundleSummary: string) => {
    const bundleKey = `bundle-${Date.now()}`;
    setCart((prev) => [
      ...prev,
      {
        key: bundleKey,
        productId: 'custom-wardrobe-bundle',
        name: '3-Piece Wardrobe Bundle',
        collectionLabel: bundleSummary,
        price: 2499,
        image: 'src/assets/images/product_solid_shirt_navy_1796661845085.jpg',
        garmentKind: 'shirt',
        primaryHex: '#1B3052',
        pattern: 'solid',
        size: 'Bundle',
        color: bundleSummary,
        colorHex: '#1B3052',
        quantity: 1,
      },
    ]);
    setBundleOpen(false);
    setBagOpen(true);
  };

  const handleModalAddToBag = (
    product: Product,
    size: GarmentSize,
    colorName: string,
    colorHex: string,
    quantity: number
  ) => {
    addItemToCart(product, size, colorName, colorHex, quantity);
    setSelectedProductId(null);
    setBagOpen(true);
  };

  const handleModalBuyNow = (
    product: Product,
    size: GarmentSize,
    colorName: string,
    colorHex: string,
    quantity: number
  ) => {
    addItemToCart(product, size, colorName, colorHex, quantity);
    setSelectedProductId(null);
    setCheckoutOpen(true);
  };

  const handleAddReview = (productId: string, review: ProductReview) => {
    setProducts((prev) =>
      prev.map((prod) => {
        if (prod.id !== productId) return prod;
        const nextReviews = [review, ...prod.reviews];
        const avg =
          nextReviews.reduce((s, r) => s + r.rating, 0) / nextReviews.length;
        return {
          ...prod,
          reviews: nextReviews,
          rating: Number(avg.toFixed(1)),
        };
      })
    );
    setToast({ message: 'Thank you! Your review has been published.' });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleOrderConfirmed = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setProfile((prev) => ({
      ...prev,
      name: order.customerName,
      phone: order.phone,
      zone: order.zone,
      address: order.address,
      preferredPayment: order.paymentMethod,
    }));
    setCart([]);
    setPromoCode('');
  };

  const handleUpdateOrderStage = (orderId: string, stage: OrderStage) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.orderId === orderId ? { ...ord, stage } : ord))
    );
    setToast({ message: `Order #${orderId} updated to ${stage}` });
  };

  const handleToggleStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const handleUpdatePrice = (productId: string, nextPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: nextPrice } : p))
    );
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
    setToast({ message: `Published ${newProd.name} to catalog` });
  };

  const handleResetDemoData = () => {
    setProducts(PRODUCTS);
    setOrders(SEEDED_ORDERS);
    setWishlistIds(DEFAULT_WISHLIST_IDS);
    setToast({ message: 'Demo catalog and orders restored to defaults.' });
  };

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeMobileTab: MobileTabKey = bagOpen
    ? 'bag'
    : trackerOpen
      ? 'track'
      : profileOpen
        ? 'profile'
        : 'home';

  const handleMobileTabSelect = (tab: MobileTabKey) => {
    if (tab === 'home') {
      setBagOpen(false);
      setTrackerOpen(false);
      setProfileOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'bag') {
      setTrackerOpen(false);
      setProfileOpen(false);
      setBagOpen(true);
      return;
    }
    if (tab === 'track') {
      setBagOpen(false);
      setProfileOpen(false);
      setTrackerOrderId(orders[0]?.orderId || 'DM-1024');
      setTrackerOpen(true);
      return;
    }
    if (tab === 'profile') {
      setBagOpen(false);
      setTrackerOpen(false);
      setProfileInitialTab('all');
      setProfileOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-14 text-[#141413] md:pb-0">
      {/* Slim Dismissible Promo Strip */}
      {promoBannerVisible && (
        <div className="flex h-9 items-center justify-between bg-[#141413] px-4 text-xs text-white sm:px-6">
          <div className="w-5" aria-hidden="true" />
          <p className="truncate text-center">
            {t.promoPrefix}{' '}
            <span className="font-mono font-semibold">WELCOME10</span> {t.promoMid}
          </p>
          <button
            type="button"
            onClick={() => setPromoBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center text-white/75 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <Header
        bagCount={bagCount}
        language={language}
        onSelectCategory={setActiveCategory}
        onOpenTrackOrder={() => {
          setTrackerOrderId(orders[0]?.orderId || 'DM-1024');
          setTrackerOpen(true);
        }}
        onOpenBag={() => setBagOpen(true)}
      />

      <main>
        <HeroSection
          language={language}
          onShopNow={scrollToCollection}
          onTrackOrder={() => {
            setTrackerOrderId(orders[0]?.orderId || 'DM-1024');
            setTrackerOpen(true);
          }}
        />

        <ProductGrid
          products={filteredProducts}
          recentlyViewed={recentlyViewedProducts}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          wishlistIds={wishlistIds}
          language={language}
          onLanguageChange={setLanguage}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onSelectProduct={openProductModal}
          onQuickAdd={handleQuickAdd}
          onToggleWishlist={toggleWishlist}
          onClearRecentlyViewed={() => setRecentIds([])}
          onOpenBundleBuilder={() => setBundleOpen(true)}
        />

        <CraftsmanshipSection />
      </main>

      <Footer
        language={language}
        onSelectCategory={setActiveCategory}
        onOpenTrackOrder={() => {
          setTrackerOrderId(orders[0]?.orderId || 'DM-1024');
          setTrackerOpen(true);
        }}
        onOpenProfile={() => {
          setProfileInitialTab('all');
          setProfileOpen(true);
        }}
        onOpenBundleBuilder={() => setBundleOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        activeTab={activeMobileTab}
        bagCount={bagCount}
        language={language}
        onSelectTab={handleMobileTabSelect}
      />

      {/* Non-blocking Quick-Add / Wishlist Feedback Toast */}
      {toast && (
        <div className="fixed right-4 bottom-18 z-40 flex items-center gap-3 rounded-lg border border-[#E5E5E2] bg-[#141413] px-4 py-3 text-xs font-medium text-white shadow-lg md:bottom-4">
          <span>{toast.message}</span>
          {toast.action === 'bag' && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setBagOpen(true);
              }}
              className="cursor-pointer font-semibold text-[#93C5FD] underline underline-offset-2 hover:text-white"
            >
              View Bag
            </button>
          )}
          {toast.action === 'wishlist' && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setProfileInitialTab('wishlist');
                setProfileOpen(true);
              }}
              className="cursor-pointer font-semibold text-[#93C5FD] underline underline-offset-2 hover:text-white"
            >
              View Wishlist
            </button>
          )}
        </div>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isWishlisted={wishlistIds.includes(selectedProduct.id)}
          onClose={() => setSelectedProductId(null)}
          onToggleWishlist={toggleWishlist}
          onAddReview={handleAddReview}
          onAddToBag={handleModalAddToBag}
          onBuyNow={handleModalBuyNow}
        />
      )}

      <CartDrawer
        open={bagOpen}
        items={cart}
        promoCode={promoCode}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={setPromoCode}
        onProceedToCheckout={() => {
          setBagOpen(false);
          setCheckoutOpen(true);
        }}
      />

      {checkoutOpen && (
        <CheckoutModal
          items={cart}
          promoCode={promoCode}
          initialProfile={profile}
          onClose={() => setCheckoutOpen(false)}
          onOrderConfirmed={handleOrderConfirmed}
          onTrackNewOrder={(newId) => {
            setCheckoutOpen(false);
            setTrackerOrderId(newId);
            setTrackerOpen(true);
          }}
        />
      )}

      {trackerOpen && (
        <OrderTrackerModal
          orders={orders}
          initialOrderId={trackerOrderId}
          onClose={() => setTrackerOpen(false)}
        />
      )}

      {profileOpen && (
        <ProfileModal
          profile={profile}
          orders={orders}
          wishlistProducts={wishlistProducts}
          initialTab={profileInitialTab}
          onSaveProfile={setProfile}
          onTrackOrder={(orderId) => {
            setProfileOpen(false);
            setTrackerOrderId(orderId);
            setTrackerOpen(true);
          }}
          onApplyVoucher={(code) => {
            setPromoCode(code);
            setToast({
              message: `Voucher ${code} applied to your bag`,
              action: 'bag',
            });
          }}
          onRemoveWishlist={removeWishlistById}
          onAddWishlistItemToBag={(product) => {
            handleQuickAdd(product);
          }}
          onViewProduct={(product) => {
            setProfileOpen(false);
            openProductModal(product);
          }}
          onClose={() => setProfileOpen(false)}
        />
      )}

      {bundleOpen && (
        <ComboBuilderModal
          products={products}
          onAddBundleToBag={(summary) => handleAddBundleToBag(summary)}
          onClose={() => setBundleOpen(false)}
        />
      )}

      {adminOpen && (
        <AdminModal
          products={products}
          orders={orders}
          onUpdateOrderStage={handleUpdateOrderStage}
          onToggleStock={handleToggleStock}
          onUpdatePrice={handleUpdatePrice}
          onAddProduct={handleAddProduct}
          onResetDemoData={handleResetDemoData}
          onClose={() => setAdminOpen(false)}
        />
      )}
    </div>
  );
}
