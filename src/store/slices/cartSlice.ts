import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { CartItem, Product } from '../../types'

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; size: string; color?: string }>) => {
      const { product, size, color = product.colors[0] || '#000' } = action.payload
      const existing = state.items.find(
        item => item.productId === product.id && item.size === size
      )
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ productId: product.id, product, quantity: 1, size, color })
      }
    },

    removeFromCart: (state, action: PayloadAction<{ productId: number; size: string }>) => {
      const { productId, size } = action.payload
      state.items = state.items.filter(
        item => !(item.productId === productId && item.size === size)
      )
    },

    updateQuantity: (
      state,
      action: PayloadAction<{ productId: number; size: string; quantity: number }>
    ) => {
      const { productId, size, quantity } = action.payload
      const item = state.items.find(
        item => item.productId === productId && item.size === size
      )
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            i => !(i.productId === productId && i.size === size)
          )
        } else {
          item.quantity = quantity
        }
      }
    },

    clearCart: state => {
      state.items = []
    },
  },
})

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items
export const selectCartCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((acc, item) => acc + item.quantity, 0)
export const selectCartSubtotal = (state: { cart: CartState }) =>
  state.cart.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
export const selectCartSavings = (state: { cart: CartState }) =>
  state.cart.items.reduce(
    (acc, item) => acc + (item.product.mrp - item.product.price) * item.quantity,
    0
  )
export const selectCartTotal = (state: { cart: CartState }) => {
  const subtotal = selectCartSubtotal(state)
  const delivery = subtotal >= 499 ? 0 : 49
  return subtotal + delivery
}
export const selectDeliveryCharge = (state: { cart: CartState }) => {
  const subtotal = selectCartSubtotal(state)
  return subtotal >= 499 ? 0 : 49
}

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer