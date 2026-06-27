export type ProductType = 'decant' | 'bnib';
export type AvailabilityStatus = 'in-stock' | 'limited' | 'coming-soon' | 'out-of-stock';
export type Gender = 'Male' | 'Female' | 'Unisex';

export interface SizeOption {
  volume: string;
  sprays: number;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  category: string;
  brand: string;
  name: string;
  availability: AvailabilityStatus;
  images: string[];
  sizes: Record<string, SizeOption>;
  description: string;
  notes: string[];
  longevity: string;
  projection: string;
  season: string;
  occasions: string[];
  gender: Gender;
  badges: string[];
  type: ProductType;
  price?: number; // For BNIB products
  quantity?: number; // For BNIB products
}

export interface CartItem {
  productId: string;
  product: Product;
  selectedSize: string;
  bottleType: 'standard' | 'premium';
  quantity: number;
  price: number;
}

export interface Review {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  date: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  userId?: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: 'cash-on-delivery' | 'bank-transfer';
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  notes?: string;
}
