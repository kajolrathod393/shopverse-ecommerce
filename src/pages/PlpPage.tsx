import { useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '../hooks'
import {
  selectPlpCategory, selectPlpFilters, selectPlpSort, selectPlpPage, selectItemsPerPage, setCategory, setPage,
} from '../store/slices/plpSlice'
import { getProductsByCategory, ALL_PRODUCTS } from '../data/products'
import { applyFiltersAndSort } from '../utils'
import FilterPanel from '../components/plp/FilterPanel'
import SortBar from '../components/plp/SortBar'
import ProductGrid from '../components/common/ProductGrid'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function PlpPage() {
  const dispatch = useAppDispatch()
  const { category } = useParams<{ category?: string }>()
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q')

  const currentCategory = category as any || 'all'
  const filters = useAppSelector(selectPlpFilters)
  const sort = useAppSelector(selectPlpSort)
  const page = useAppSelector(selectPlpPage)
  const itemsPerPage = useAppSelector(selectItemsPerPage)

  // Set category on mount/change
  if (currentCategory !== useAppSelector(selectPlpCategory)) {
    dispatch(setCategory(currentCategory))
  }

  // Get products
  const allProducts = currentCategory === 'all'
    ? ALL_PRODUCTS
    : getProductsByCategory(currentCategory)

  // Search filter
  let searchedProducts = allProducts
  if (q) {
    const query = q.toLowerCase()
    searchedProducts = allProducts.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query)
    )
  }

  // Apply filters and sort
  const filteredProducts = useMemo(
    () => applyFiltersAndSort(searchedProducts, filters, sort),
    [searchedProducts, filters, sort]
  )

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const start = (page - 1) * itemsPerPage
  const end = start + itemsPerPage
  const pageProducts = filteredProducts.slice(start, end)

  const categoryLabel = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : 'All Products'

  return (
    <div className="min-h-[60vh]">
      {/* Breadcrumb & title */}
      <div className="max-w-[1400px] mx-auto px-6 py-4">
        <p className="text-xs text-gray-500 mb-1">Home / <span className="text-gray-800 dark:text-gray-200">{categoryLabel}</span></p>
        <h1 className="font-display text-3xl font-semibold text-gray-900 dark:text-white">
          {q ? `Search: "${q}"` : categoryLabel}
        </h1>
      </div>

      {/* Main */}
      <div className="max-w-[1400px] mx-auto px-6 pb-12 grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="hidden md:block">
          <div className="sticky top-20">
            <FilterPanel />
          </div>
        </div>

        {/* Products */}
        <div className="md:col-span-3">
          <SortBar count={filteredProducts.length} />

          {/* Grid */}
          <ProductGrid products={pageProducts} columns={4} />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1 mt-12">
              <button
                onClick={() => dispatch(setPage(Math.max(1, page - 1)))}
                disabled={page === 1}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                const pageNum = page <= 3 ? i + 1 : i + page - 2
                if (pageNum > totalPages) return null
                return (
                  <button
                    key={pageNum}
                    onClick={() => dispatch(setPage(pageNum))}
                    className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                      page === pageNum
                        ? 'bg-brand-500 text-white'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              })}

              <button
                onClick={() => dispatch(setPage(Math.min(totalPages, page + 1)))}
                disabled={page === totalPages}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
