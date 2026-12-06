export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  category: CategoryType;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isNew?: boolean;
  isTrending?: boolean;
  isBestSeller?: boolean;
  isTodaysDeal?: boolean;
  popularityScore?: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  specs: Record<string, string>;
  warranty: string;
  deliveryInfo?: string;
  reviews?: ProductReview[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type CategoryType =
  | 'All'
  | 'Smartphones'
  | 'Laptops'
  | 'Headphones & Earbuds'
  | 'Smartwatches'
  | 'Gaming Accessories'
  | 'Other Electronics'
  | 'Audio & Acoustics'
  | 'Keyboards & Input'
  | 'Smart Hardware'
  | 'Power & Charging'
  | 'DIY & Prototyping'
  | 'Measurement Tools';

export interface FilterState {
  category: CategoryType;
  brand: string;
  search: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'popularity' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export type PaymentMethodType = 'card' | 'upi' | 'netbanking' | 'cod';

export interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: PaymentMethodType;
  upiId?: string;
  bankName?: string;
  orderNotes?: string;
}

export type OrderStatus =
  | 'Processing'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface OrderTrackingStep {
  status: OrderStatus;
  label: string;
  timestamp: string;
  completed: boolean;
}

export interface PlacedOrder {
  orderId: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  productSavings: number;
  couponDiscount: number;
  shipping: number;
  tax: number;
  total: number;
  customer: CheckoutForm;
  status: OrderStatus;
  paymentStatus:
    | 'Cash on Delivery (Due on Receipt)'
    | 'Awaiting Payment Verification (No Charge Processed)';
  estimatedDelivery: string;
  trackingSteps: OrderTrackingStep[];
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  joinedDate: string;
  addresses: SavedAddress[];
  settings: {
    emailPromotions: boolean;
    smsOrderAlerts: boolean;
    twoFactorEnabled: boolean;
  };
}

export type LogisticsLanguage = 'en' | 'hi' | 'es' | 'sw';

export interface LogisticsWorker {
  id: string;
  name: string;
  role: string;
  depot: string;
  assignedRoute: string;
  pendingParcels: number;
}
