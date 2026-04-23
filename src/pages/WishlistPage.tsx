import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../hooks'
import { selectWishlistItems, toggleWishlist } from '../store/slices/wishlistSlice'
import { addToCart } from '../store/slices/cartSlice'
import { formatPrice } from '../utils'

export default function WishlistPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const wishlist = useAppSelector(selectWishlistItems)

  const handleMoveToCart = (product: any) => {
    dispatch(addToCart({ product, size: product.sizes[0] || 'M', color: product.colors[0] || '#000' }))
    toast.success('Added to cart!')
  }

  const handleRemove = (product: any) => {
    dispatch(toggleWishlist(product))
    toast('Removed from wishlist')
  }

  if (wishlist.length === 0) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 py-12 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <Heart className="w-24 h-24 mx-auto text-gray-300 dark:text-gray-700 mb-4" />
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8">Save items you love and come back to them later</p>
        <button onClick={() => navigate('/shop')} className="px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl transition-colors">
          Start Exploring
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-1">My Wishlist</h1>
      <p className="text-gray-500 mb-8">{wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {wishlist.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 group hover:shadow-lg transition-all"
          >
            {/* Image */}
            <div
              className="relative h-52 bg-gray-50 dark:bg-gray-800 overflow-hidden cursor-pointer"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <img
                src={product.emoji}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop'
                }}
              />
              {/* Remove from wishlist */}
              <button
                onClick={(e) => { e.stopPropagation(); handleRemove(product) }}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 dark:bg-gray-900/90 flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors"
              >
                <Heart className="w-4 h-4 fill-red-500" />
              </button>
            </div>

            {/* Info */}
            <div className="p-4">
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">{product.brand}</p>
              <h3
                className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2 mb-2 cursor-pointer hover:text-pink-500"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-3">
                <span className="bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">⭐ {product.rating}</span>
                <span className="text-[11px] text-gray-400">({product.reviewCount.toLocaleString()})</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
                <span className="text-xs text-gray-400 line-through">{formatPrice(product.mrp)}</span>
                <span className="text-xs font-semibold text-emerald-600">({product.discount}% off)</span>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={() => handleMoveToCart(product)}
                className="w-full flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white text-sm font-bold py-2.5 rounded-xl transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
