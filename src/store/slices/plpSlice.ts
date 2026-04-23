import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { PlpFilters, SortOption, Category } from '../../types'

interface PlpState {
  category: Category | 'all'
  filters: PlpFilters
  sort: SortOption
  page: number
  itemsPerPage: number
}

const initialState: PlpState = {
  category: 'all',
  filters: {
    priceRange: [0, 10000],
    brands: [],
    rating: 0,
    discount: 0,
    colors: [],
    sizes: [],
  },
  sort: 'popularity',
  page: 1,
  itemsPerPage: 16,
}

const plpSlice = createSlice({
  name: 'plp',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<Category | 'all'>) => {
      state.category = action.payload
      state.page = 1
      state.filters = initialState.filters
    },
    setFilters: (state, action: PayloadAction<Partial<PlpFilters>>) => {
      state.filters = { ...state.filters, ...action.payload }
      state.page = 1
    },
    resetFilters: state => {
      state.filters = initialState.filters
      state.page = 1
    },
    setSort: (state, action: PayloadAction<SortOption>) => {
      state.sort = action.payload
      state.page = 1
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload
    },
    toggleBrand: (state, action: PayloadAction<string>) => {
      const idx = state.filters.brands.indexOf(action.payload)
      if (idx >= 0) {
        state.filters.brands.splice(idx, 1)
      } else {
        state.filters.brands.push(action.payload)
      }
      state.page = 1
    },
    toggleSize: (state, action: PayloadAction<string>) => {
      const idx = state.filters.sizes.indexOf(action.payload)
      if (idx >= 0) {
        state.filters.sizes.splice(idx, 1)
      } else {
        state.filters.sizes.push(action.payload)
      }
      state.page = 1
    },
    toggleColor: (state, action: PayloadAction<string>) => {
      const idx = state.filters.colors.indexOf(action.payload)
      if (idx >= 0) {
        state.filters.colors.splice(idx, 1)
      } else {
        state.filters.colors.push(action.payload)
      }
      state.page = 1
    },
  },
})

export const selectPlpCategory = (state: { plp: PlpState }) => state.plp.category
export const selectPlpFilters = (state: { plp: PlpState }) => state.plp.filters
export const selectPlpSort = (state: { plp: PlpState }) => state.plp.sort
export const selectPlpPage = (state: { plp: PlpState }) => state.plp.page
export const selectItemsPerPage = (state: { plp: PlpState }) => state.plp.itemsPerPage

export const {
  setCategory,
  setFilters,
  resetFilters,
  setSort,
  setPage,
  toggleBrand,
  toggleSize,
  toggleColor,
} = plpSlice.actions
export default plpSlice.reducer