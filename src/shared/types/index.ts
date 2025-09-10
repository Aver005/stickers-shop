export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  size: ProductSize;
  stock: number;
  rating: number;
  reviewCount: number;
  dateAdded: string;
  tags: string[];
  isPopular?: boolean;
}

export interface ProductSize {
  width: number;
  height: number;
  unit: 'cm' | 'mm' | 'inch';
}

export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  balance: number;
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: string;
  userName: string;
  userAvatar?: string;
}

export interface ComparisonItem {
  product: Product;
  addedAt: string;
}

export interface PaymentData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

export interface AppState {
  user: User | null;
  cart: CartItem[];
  favorites: string[];
  comparison: ComparisonItem[];
  isLoading: boolean;
  error: string | null;
}

export type SortOption = 'price-asc' | 'price-desc' | 'rating' | 'date' | 'popularity';

export type FilterOptions = {
  category?: string;
  priceRange?: [number, number];
  minRating?: number;
  inStock?: boolean;
  size?: ProductSize;
};

export interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T;
  pagination?: PaginationData;
  success: boolean;
  message?: string;
}

export type Theme = 'light' | 'dark' | 'auto';

export interface NotificationData {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  createdAt: string;
}