// ==================== PRODUCT TYPES ====================
export interface Product {
  id: number
  name: string
  brand: string
  category: Category
  emoji: string
  price: number
  mrp: number
  discount: number
  rating: number
  reviewCount: number
  salesCount: number
  badge: 'new' | 'sale' | 'hot' | null
  isNew: boolean
  isBestSeller: boolean
  isTrending: boolean
  description: string
  colors: string[]
  sizes: Size[]
  images: string[]
  specifications: Record<string, string>
  inStock: boolean
}

export type Category =
  | 'women'
  | 'men'
  | 'kids'
  | 'beauty'
  | 'footwear'
  | 'accessories'
  | 'sport'
  | 'sale'

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | '3XL' | '6' | '7' | '8' | '9' | '10' | '11'

// ==================== CART TYPES ====================
export interface CartItem {
  productId: number
  product: Product
  quantity: number
  size: string
  color: string
}

// ==================== ORDER TYPES ====================
export type OrderStatus = 'processing' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled' | 'returned'

export interface OrderItem {
  product: Product
  quantity: number
  size: string
  price: number
}

export interface Order {
  id: string
  items: OrderItem[]
  status: OrderStatus
  total: number
  placedAt: string
  estimatedDelivery: string
  address: Address
  paymentMethod: PaymentMethod
}

// ==================== USER TYPES ====================
export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  memberSince: string
  drip_coins: number
}

// ==================== ADDRESS TYPES ====================
export interface Address {
  id: string
  type: 'home' | 'work' | 'other'
  name: string
  phone: string
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

// ==================== PAYMENT TYPES ====================
export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod' | 'wallet'

export interface SavedCard {
  id: string
  last4: string
  brand: string
  expiry: string
  isDefault: boolean
}

// ==================== FILTER TYPES ====================
export interface PlpFilters {
  priceRange: [number, number]
  brands: string[]
  rating: number
  discount: number
  colors: string[]
  sizes: string[]
}

export type SortOption =
  | 'popularity'
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'rating'
  | 'discount'

// ==================== REVIEW TYPES ====================
export interface Review {
  id: string
  author: string
  avatar: string
  rating: number
  title: string
  body: string
  date: string
  verified: boolean
  helpful: number
  images?: string[]
}

// ==================== UI TYPES ====================
export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info' | 'warning'
}

export interface NavCategory {
  id: Category | 'all'
  label: string
  emoji: string
}
