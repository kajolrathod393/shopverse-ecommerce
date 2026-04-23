import { useState } from 'react'
import { ChevronDown, ChevronUp, X } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import {
  selectPlpFilters, setFilters, resetFilters, toggleBrand, toggleSize, toggleColor,
} from '../../store/slices/plpSlice'
import { getProductsByCategory, selectPlpCategory } from '../../store/slices/plpSlice'
import { ALL_PRODUCTS } from '../../data/products'

const SIZES   = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const COLORS  = ['#FF3F6C', '#14142B', '#F5F5F5', '#5E81AC', '#A3BE8C', '#EBCB8B', '#BF616A', '#D08770']
const RATINGS = [4, 3, 2]
const DISCOUNTS = [50, 40, 30, 20]

interface SectionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
}

function FilterSection({ title, children, defaultOpen = true }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-t border-gray-100 dark:border-gray-800 pt-4 pb-2">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 hover:text-brand-500"
      >
        {title}
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {open && <div>{children}</div>}
    </div>
  )
}

export default function FilterPanel() {
  const dispatch = useAppDispatch()
  const filters  = useAppSelector(selectPlpFilters)
  const category = useAppSelector(selectPlpCategory as any)

  const brands = [...new Set(
    (category === 'all' ? ALL_PRODUCTS : ALL_PRODUCTS.filter(p => p.category === category))
      .map(p => p.brand)
  )].slice(0, 10)

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.rating > 0 ||
    filters.discount > 0 ||
    filters.sizes.length > 0 ||
    filters.colors.length > 0 ||
    filters.priceRange[1] < 10000

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white text-base">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={() => dispatch(resetFilters())}
            className="text-brand-500 text-xs font-semibold flex items-center gap-1 hover:text-brand-700"
          >
            <X className="w-3 h-3" /> Clear All
          </button>
        )}
      </div>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <input
          type="range"
          min={0}
          max={10000}
          step={100}
          value={filters.priceRange[1]}
          onChange={e => dispatch(setFilters({ priceRange: [0, Number(e.target.value)] }))}
          className="w-full accent-brand-500 mb-2"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>₹0</span>
          <span className="font-semibold text-brand-500">₹{filters.priceRange[1].toLocaleString()}</span>
        </div>
      </FilterSection>

      {/* Brands */}
      <FilterSection title="Brand">
        <div className="flex flex-col gap-2">
          {brands.map(b => (
            <label key={b} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.brands.includes(b)}
                onChange={() => dispatch(toggleBrand(b))}
                className="filter-checkbox"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {b}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Customer Rating">
        <div className="flex flex-col gap-2">
          {RATINGS.map(r => (
            <label key={r} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="rating"
                checked={filters.rating === r}
                onChange={() => dispatch(setFilters({ rating: filters.rating === r ? 0 : r }))}
                className="filter-checkbox"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {'⭐'.repeat(r)} {r}★ & above
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Discount */}
      <FilterSection title="Discount">
        <div className="flex flex-col gap-2">
          {DISCOUNTS.map(d => (
            <label key={d} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="discount"
                checked={filters.discount === d}
                onChange={() => dispatch(setFilters({ discount: filters.discount === d ? 0 : d }))}
                className="filter-checkbox"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">{d}% or more</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Colors */}
      <FilterSection title="Color">
        <div className="flex flex-wrap gap-2.5">
          {COLORS.map(c => (
            <button
              key={c}
              onClick={() => dispatch(toggleColor(c))}
              className={`w-7 h-7 rounded-full transition-all duration-200 border-2 ${
                filters.colors.includes(c)
                  ? 'scale-110 border-brand-500 shadow-md'
                  : 'border-transparent hover:scale-110'
              }`}
              style={{ background: c, boxShadow: c === '#F5F5F5' ? 'inset 0 0 0 1px #ddd' : undefined }}
              title={c}
            />
          ))}
        </div>
      </FilterSection>

      {/* Sizes */}
      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map(s => (
            <button
              key={s}
              onClick={() => dispatch(toggleSize(s))}
              className={`px-3 py-1.5 text-xs font-medium border rounded-lg transition-all duration-200 ${
                filters.sizes.includes(s)
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white'
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-500'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterSection>
    </aside>
  )
}
