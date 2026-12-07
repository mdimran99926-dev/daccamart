export type Language = 'en' | 'bn';

export type CategoryKey =
  | 'all'
  | 'solid-shirts'
  | 'stripe-shirts'
  | 'polos'
  | 'hoodies';

export type GarmentSize = 'M' | 'L' | 'XL' | 'XXL';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type GarmentKind = 'shirt' | 'polo' | 'sweatshirt';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  fitFeedback: 'True to Size' | 'Tailored Slim' | 'Relaxed Fit';
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  collectionLabel: string;
  category: Exclude<CategoryKey, 'all'>;
  price: number;
  compareAtPrice?: number;
  statusText?: string;
  image?: string;
  garmentKind: GarmentKind;
  pattern?: 'solid' | 'stripe' | 'pique' | 'herringbone';
  primaryHex: string;
  accentHex?: string;
  fabric: string;
  fit: string;
  description: string;
  colors: ColorOption[];
  sizes: GarmentSize[];
  inStock: boolean;
  featuredRank: number;
  rating: number;
  reviews: ProductReview[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  collectionLabel: string;
  price: number;
  image?: string;
  garmentKind: GarmentKind;
  primaryHex: string;
  accentHex?: string;
  pattern?: 'solid' | 'stripe' | 'pique' | 'herringbone';
  size: GarmentSize | 'Bundle';
  color: string;
  colorHex: string;
  quantity: number;
}

export type DeliveryZone = 'inside-dhaka' | 'outside-dhaka';

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'card';

export type OrderStage =
  | 'Order Placed'
  | 'Quality Check & Packing'
  | 'Out for Delivery'
  | 'Delivered';

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  division?: string;
  district?: string;
  zone: DeliveryZone;
  address: string;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  promoCode?: string;
  discountAmount: number;
  shippingFee: number;
  subtotal: number;
  total: number;
  stage: OrderStage;
  estimatedDelivery: string;
  items: CartItem[];
}
