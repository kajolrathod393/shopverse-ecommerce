import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface UiState {
  darkMode: boolean
  mobileMenuOpen: boolean
  searchQuery: string
  isSearching: boolean
}

const getInitialDarkMode = () => {
  if (typeof window !== 'undefined') {
    return (
      localStorage.getItem('darkMode') === 'true' ||
      window.matchMedia('(prefers-color-scheme: dark)').matches
    )
  }
  return false
}

const initialState: UiState = {
  darkMode: getInitialDarkMode(),
  mobileMenuOpen: false,
  searchQuery: '',
  isSearching: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: state => {
      state.darkMode = !state.darkMode
      if (typeof window !== 'undefined') {
        localStorage.setItem('darkMode', String(state.darkMode))
        document.documentElement.classList.toggle('dark', state.darkMode)
      }
    },
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.darkMode = action.payload
      if (typeof window !== 'undefined') {
        localStorage.setItem('darkMode', String(action.payload))
        document.documentElement.classList.toggle('dark', action.payload)
      }
    },
    toggleMobileMenu: state => {
      state.mobileMenuOpen = !state.mobileMenuOpen
    },
    closeMobileMenu: state => {
      state.mobileMenuOpen = false
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload
    },
    setIsSearching: (state, action: PayloadAction<boolean>) => {
      state.isSearching = action.payload
    },
  },
})

export const selectDarkMode = (state: { ui: UiState }) => state.ui.darkMode
export const selectMobileMenuOpen = (state: { ui: UiState }) => state.ui.mobileMenuOpen
export const selectSearchQuery = (state: { ui: UiState }) => state.ui.searchQuery

export const {
  toggleDarkMode,
  setDarkMode,
  toggleMobileMenu,
  closeMobileMenu,
  setSearchQuery,
  setIsSearching,
} = uiSlice.actions
export default uiSlice.reducer