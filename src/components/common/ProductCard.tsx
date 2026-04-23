import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { toggleWishlist, selectIsWishlisted } from '../../store/slices/wishlistSlice'
import { addToCart } from '../../store/slices/cartSlice'
import type { Product } from '../../types'
import { formatPrice } from '../../utils'

interface Props {
  product: Product
  index?: number
  compact?: boolean
}

export default function ProductCard({ product, index = 0, compact = false }: Props) {
  const dispatch  = useAppDispatch()
  const navigate  = useNavigate()
  const isWished  = useAppSelector(selectIsWishlisted(product.id))
  const [imgError, setImgError] = useState(false)

  const handleWishToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch(toggleWishlist(product))
    toast(isWished ? 'Removed from wishlist' : '❤️ Added to wishlist!', {
      icon: isWished ? '💔' : '❤️',
    })
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch(addToCart({
      product,
      size: product.sizes[0] || 'M',
      color: product.colors[0] || '#000',
    }))
    toast.success('Added to cart!')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      className="rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Image area */}
      <div className="relative overflow-hidden bg-gray-50 dark:bg-gray-800">
        {!imgError ? (
          <img
            src={product.emoji}
            alt={product.name}
            onError={() => setImgError(true)}
            className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${compact ? 'h-44' : 'h-64'}`}
          />
        ) : (
          <div className={`w-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-400 text-sm ${compact ? 'h-44' : 'h-64'}`}>
            No Image
          </div>
        )}

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide ${
            product.badge === 'new' ? 'bg-emerald-500 text-white' :
            product.badge === 'sale' ? 'bg-pink-500 text-white' :
            'bg-orange-500 text-white'
          }`}>
            {product.badge.toUpperCase()}
          </span>
        )}

        {/* Wishlist button */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={handleWishToggle}
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
            isWished
              ? 'bg-red-50 text-red-500'
              : 'bg-white/90 dark:bg-gray-900/90 text-gray-400 hover:text-red-500 hover:bg-red-50'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWished ? 'fill-red-500 text-red-500' : ''}`} />
        </motion.button>

        {/* Add to Cart button — shows on hover */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-bold py-2.5 flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </motion.button>

        {/* Discount ribbon */}
        {product.discount >= 40 && (
          <div className="absolute bottom-0 left-0 bg-pink-500 text-white text-[10px] font-bold px-2 py-0.5">
            {product.discount}% OFF
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
          {product.brand}
        </div>
        <div className="text-sm text-gray-700 dark:text-gray-200 line-clamp-2 mb-2 leading-snug">
          {product.name}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <span className="bg-emerald-600 text-white text-[11px] font-semibold px-1.5 py-0.5 rounded">
            ⭐ {product.rating}
          </span>
          <span className="text-[11px] text-gray-400">({product.reviewCount.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</span>
          <span className="text-xs text-gray-400 line-through">{formatPrice(product.mrp)}</span>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">({product.discount}% off)</span>
        </div>
      </div>
    </motion.div>
  )
}
