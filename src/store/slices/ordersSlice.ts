import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { CartItem } from '../../types'

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'processing' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  placedAt: string
  address: {
    firstName: string
    lastName: string
    line1: string
    city: string
    pincode: string
    phone: string
  }
  paymentMethod: string
}

interface OrdersState {
  orders: Order[]
}

const initialState: OrdersState = { orders: [] }

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload)
    },
  },
})

export const selectOrders = (state: { orders: OrdersState }) => state.orders.orders
export const { placeOrder } = ordersSlice.actions
export default ordersSlice.reducer