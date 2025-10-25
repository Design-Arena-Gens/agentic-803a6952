export interface Review {
  id: number;
  rating: number;
  comment: string;
  createdAt: string;
  userId?: number;
  userName?: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  category?: string;
  stock?: number;
  active?: boolean;
  featured?: boolean;
  averageRating?: number;
  reviewCount?: number;
  createdAt?: string;
  updatedAt?: string;
  reviews?: Review[];
}

export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
  last: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AuthUser {
  token: string;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
}

export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  roles: string[];
  createdAt: string;
}

export interface OrderItem {
  id: number;
  productId: number | null;
  name: string;
  imageUrl?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: number;
  status: string;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  paymentIntentId?: string;
  paymentStatus?: string;
  shippingFullName?: string;
  shippingLine1?: string;
  shippingLine2?: string;
  shippingCity?: string;
  shippingState?: string;
  shippingPostalCode?: string;
  shippingCountry?: string;
  contactPhone?: string;
  createdAt?: string;
  updatedAt?: string;
  items: OrderItem[];
}

export interface SiteContent {
  id: number;
  slug: string;
  title: string;
  body: string;
  updatedAt: string;
}
