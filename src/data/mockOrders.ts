import type { Order } from '../types'
import { ALL_PRODUCTS } from './products'

export const MOCK_ORDERS: Order[] = [
  {
    id: 'SV2025089',
    items: [
      { product: ALL_PRODUCTS[5], quantity: 1, size: 'M', price: ALL_PRODUCTS[5].price },
      { product: ALL_PRODUCTS[12], quantity: 2, size: 'L', price: ALL_PRODUCTS[12].price },
    ],
    status: 'delivered',
    total: ALL_PRODUCTS[5].price + ALL_PRODUCTS[12].price * 2,
    placedAt: '15 Dec 2024',
    estimatedDelivery: '19 Dec 2024',
    address: {
      id: 'addr1',
      type: 'home',
      name: 'Rahul Sharma',
      phone: '9876543210',
      line1: '42, Green Park Colony',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110016',
      isDefault: true,
    },
    paymentMethod: 'upi',
  },
  {
    id: 'SV2025067',
    items: [
      { product: ALL_PRODUCTS[0], quantity: 1, size: 'S', price: ALL_PRODUCTS[0].price },
    ],
    status: 'shipped',
    total: ALL_PRODUCTS[0].price,
    placedAt: '02 Jan 2025',
    estimatedDelivery: '07 Jan 2025',
    address: {
      id: 'addr1',
      type: 'home',
      name: 'Rahul Sharma',
      phone: '9876543210',
      line1: '42, Green Park Colony',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110016',
      isDefault: true,
    },
    paymentMethod: 'card',
  },
  {
    id: 'SV2025199',
    items: [
      { product: ALL_PRODUCTS[30], quantity: 1, size: 'XL', price: ALL_PRODUCTS[30].price },
      { product: ALL_PRODUCTS[35], quantity: 1, size: 'M', price: ALL_PRODUCTS[35].price },
    ],
    status: 'processing',
    total: ALL_PRODUCTS[30].price + ALL_PRODUCTS[35].price,
    placedAt: '08 Jan 2025',
    estimatedDelivery: '13 Jan 2025',
    address: {
      id: 'addr2',
      type: 'work',
      name: 'Rahul Sharma',
      phone: '9876543210',
      line1: 'Tower C, DLF Cyber City',
      city: 'Gurugram',
      state: 'Haryana',
      pincode: '122002',
      isDefault: false,
    },
    paymentMethod: 'netbanking',
  },
]

export const MOCK_ADDRESSES = [
  {
    id: 'addr1',
    type: 'home' as const,
    name: 'Rahul Sharma',
    phone: '9876543210',
    line1: '42, Green Park Colony',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110016',
    isDefault: true,
  },
  {
    id: 'addr2',
    type: 'work' as const,
    name: 'Rahul Sharma',
    phone: '9876543210',
    line1: 'Tower C, DLF Cyber City',
    city: 'Gurugram',
    state: 'Haryana',
    pincode: '122002',
    isDefault: false,
  },
]