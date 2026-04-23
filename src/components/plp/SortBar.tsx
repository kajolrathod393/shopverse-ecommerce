import { useAppDispatch, useAppSelector } from '../../hooks'
import { setSort, selectPlpSort } from '../../store/slices/plpSlice'
import type { SortOption } from '../../types'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popularity',  label: 'Popularity' },
  { value: 'newest',      label: 'Newest First' },
  { value: 'price_asc',   label: 'Price: Low to High' },
  { value: 'price_desc',  label: 'Price: High to Low' },
  { value: 'rating',      label: 'Customer Rating' },
  { value: 'discount',    label: 'Discount' },
]

interface Props { count: number }

export default function SortBar({ count }: Props) {
  const dispatch = useAppDispatch()
  const sort     = useAppSelector(selectPlpSort)

  return (
    <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100 dark:border-gray-800">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        <span className="font-semibold text-gray-900 dark:text-white">{count.toLocaleString()}</span> products found
      </p>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500 hidden sm:block">Sort by:</span>
        <select
          value={sort}
          onChange={e => dispatch(setSort(e.target.value as SortOption))}
          className="text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 focus:outline-none focus:border-brand-500 cursor-pointer"
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
