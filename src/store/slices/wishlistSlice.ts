import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Product } from '../../types'

interface WishlistState {
  items: Product[]
}

const initialState: WishlistState = { items: [] }

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action: PayloadAction<Product>) => {
      const idx = state.items.findIndex(p => p.id === action.payload.id)
      if (idx >= 0) {
        state.items.splice(idx, 1)
      } else {
        state.items.push(action.payload)
      }
    },
    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(p => p.id !== action.payload)
    },
    clearWishlist: state => {
      state.items = []
    },
  },
})

export const selectWishlistItems = (state: { wishlist: WishlistState }) => state.wishlist.items
export const selectIsWishlisted = (id: number) => (state: { wishlist: WishlistState }) =>
  state.wishlist.items.some(p => p.id === id)
export const selectWishlistCount = (state: { wishlist: WishlistState }) =>
  state.wishlist.items.length

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer