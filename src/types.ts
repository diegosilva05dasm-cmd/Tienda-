export type Currency = 'UYU' | 'USD' | 'BRL';

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  priceUYU: number; // Price in Uruguayan Pesos (UYU)
  originalPriceUYU?: number;
  discountPercent?: number;
  stock: number;
  rating: number;
  reviewsCount: number;
  image: string;
  additionalImages?: string[];
  description: string;
  isBestSeller?: boolean;
  isFlashDeal?: boolean;
  flashDealEndTime?: string; // ISO string for countdown
  tags: string[];
  specs?: Record<string, string>;
}

export interface WishlistItem {
  productId: string;
  addedAt: number;
  quantity: number;
  selected: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DepartmentShipping {
  code: string;
  name: string;
  costUYU: number;
  estimatedDays: string;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'fixed' | 'freeship';
  value: number; // e.g. 10 for 10% or 500 for $500 UYU off
  minPurchaseUYU: number;
  description: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

export type ViewTab = 'home' | 'wishlist' | 'catalog' | 'deals' | 'bestsellers';
