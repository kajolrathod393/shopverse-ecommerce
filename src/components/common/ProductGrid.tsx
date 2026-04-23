import ProductCard from './ProductCard'
import SkeletonCard from './SkeletonCard'
import type { Product } from '../../types'

interface Props {
  products: Product[]
  loading?: boolean
  columns?: 2 | 3 | 4 | 5
  compact?: boolean
}

const COLS: Record<number, string> = {
  2: 'grid-cols-2',
  3: 'grid-cols-2 sm:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
}

export default function ProductGrid({ products, loading = false, columns = 4, compact = false }: Props) {
  if (loading) {
    return (
      <div className={`grid ${COLS[columns]} gap-4`}>
        {Array.from({ length: columns * 2 }).map((_, i) => (
          <SkeletonCard key={i} compact={compact} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No products found</h3>
        <p className="text-gray-500">Try adjusting your filters or search query</p>
      </div>
    )
  }

  return (
    <div className={`grid ${COLS[columns]} gap-4`}>
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} compact={compact} />
      ))}
    </div>
  )
}
