import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface User {
  name: string
  email: string
  phone: string
  memberSince: string
  drip_coins: number
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

const MOCK_USER: User = {
  name: 'Rahul Sharma',
  email: 'rahul@example.com',
  phone: '9876543210',
  memberSince: 'January 2023',
  drip_coins: 1240,
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    mockLogin: (state) => {
      state.user = MOCK_USER
      state.isAuthenticated = true
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
      }
    },
  },
})

export const selectUser = (state: { auth: AuthState }) => state.auth.user
export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated

export const { mockLogin, logout, updateUser } = authSlice.actions
export default authSlice.reducer