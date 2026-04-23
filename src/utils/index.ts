import type { Product, PlpFilters, SortOption } from '../types'

export const formatPrice = (n: number): string =>
  '₹' + n.toLocaleString('en-IN')

export const formatDiscount = (d: number): string => `${d}% OFF`

export const getDeliveryDate = (daysAhead: number): string => {
  const d = new Date()
  d.setDate(d.getDate() + daysAhead)
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

export const generateOrderId = (): string =>
  'SV' + Date.now().toString().slice(-7)

export const applyFiltersAndSort = (
  products: Product[],
  filters: PlpFilters,
  sort: SortOption
): Product[] => {
  let result = [...products]

  // Price
  result = result.filter(
    p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
  )

  // Brands
  if (filters.brands.length > 0) {
    result = result.filter(p => filters.brands.includes(p.brand))
  }

  // Rating
  if (filters.rating > 0) {
    result = result.filter(p => p.rating >= filters.rating)
  }

  // Discount
  if (filters.discount > 0) {
    result = result.filter(p => p.discount >= filters.discount)
  }

  // Sizes
  if (filters.sizes.length > 0) {
    result = result.filter(p => p.sizes.some(s => filters.sizes.includes(s)))
  }

  // Sort
  switch (sort) {
    case 'price_asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price_desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'discount':
      result.sort((a, b) => b.discount - a.discount)
      break
    case 'newest':
      result.sort((a, b) => b.id - a.id)
      break
    default:
      result.sort((a, b) => b.reviewCount - a.reviewCount)
  }

  return result
}

export const getRatingStars = (rating: number): string => {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty)
}

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'delivered': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
    case 'shipped': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
    case 'processing': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
    case 'confirmed': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
    case 'cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    case 'returned': return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
    default: return 'bg-gray-100 text-gray-600'
  }
}

export const getStatusLabel = (status: string): string => {
  const map: Record<string, string> = {
    delivered: '✓ Delivered',
    shipped: '🚚 Shipped',
    processing: '⏳ Processing',
    confirmed: '✓ Confirmed',
    cancelled: '✕ Cancelled',
    returned: '↩ Returned',
  }
  return map[status] || status
}

export const COUPON_CODES: Record<string, { type: 'flat' | 'percent'; value: number; description: string }> = {
  SHOPVERSE10: { type: 'percent', value: 10, description: '10% off on your order' },
  WELCOME200: { type: 'flat', value: 200, description: '₹200 off on orders above ₹999' },
  NEWUSER: { type: 'percent', value: 15, description: '15% off for new users' },
  FLASH50: { type: 'flat', value: 50, description: '₹50 off — flash deal' },
}

export const applyCoupon = (
  code: string,
  subtotal: number
): { discount: number; message: string } | null => {
  const coupon = COUPON_CODES[code.toUpperCase()]
  if (!coupon) return null
  if (code.toUpperCase() === 'WELCOME200' && subtotal < 999) {
    return null
  }
  const discount =
    coupon.type === 'flat'
      ? coupon.value
      : Math.floor((subtotal * coupon.value) / 100)
  return { discount, message: coupon.description }
}