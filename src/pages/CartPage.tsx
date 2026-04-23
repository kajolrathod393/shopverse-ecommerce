import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Trash2, Heart, ShoppingBag, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../hooks'
import {
  selectCartItems, selectCartSubtotal, selectCartSavings, selectDeliveryCharge, removeFromCart, updateQuantity,
} from '../store/slices/cartSlice'
import { toggleWishlist } from '../store/slices/wishlistSlice'
import { formatPrice, applyCoupon } from '../utils'

const COUPON_SUGGESTIONS = ['SHOPVERSE10', 'WELCOME200', 'NEWUSER']

export default function CartPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const subtotal = useAppSelector(selectCartSubtotal)
  const savings = useAppSelector(selectCartSavings)
  const delivery = useAppSelector(selectDeliveryCharge)
  const total = subtotal + delivery
  const [couponInput, setCouponInput] = useState('')

  const handleCoupon = (code: string) => {
    const result = applyCoupon(code, subtotal)
    if (result) toast.success(`✅ ${code} applied! ${result.message}`)
    else toast.error('Coupon not valid for this order')
    setCouponInput('')
  }

  if (items.length === 0) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 py-12 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 dark:text-gray-700 mb-4" />
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">Your bag is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet</p>
        <button onClick={() => navigate('/shop')} className="px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl transition-colors">
          Start Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-[60vh] bg-gray-50 dark:bg-gray-950">
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-1">Shopping Cart</h1>
        <p className="text-gray-500 mb-8">{items.length} item{items.length !== 1 ? 's' : ''} in your bag</p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Items */}
          <div className="md:col-span-2 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={`${item.productId}-${item.size}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-4"
              >
                {/* Product Image */}
                <div
                  className="w-28 h-36 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer bg-gray-50 dark:bg-gray-800"
                  onClick={() => navigate(`/product/${item.productId}`)}
                >
                  <img
                    src={item.product.emoji}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=250&fit=crop'
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-400 uppercase mb-1">{item.product.brand}</p>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">{item.product.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-3 text-xs">
                    <span className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">Size: {item.size}</span>
                    <span className="w-5 h-5 rounded border border-gray-300 dark:border-gray-600 inline-block" style={{ background: item.color }} />
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-0 mb-3 border border-gray-200 dark:border-gray-700 rounded-lg w-fit overflow-hidden">
                    <button
                      onClick={() => dispatch(updateQuantity({ productId: item.productId, size: item.size, quantity: item.quantity - 1 }))}
                      className="px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-bold text-lg"
                    >−</button>
                    <span className="px-4 py-1.5 font-medium border-x border-gray-200 dark:border-gray-700">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(updateQuantity({ productId: item.productId, size: item.size, quantity: item.quantity + 1 }))}
                      className="px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors font-bold text-lg"
                    >+</button>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 text-xs">
                    <button
                      onClick={() => {
                        dispatch(toggleWishlist(item.product))
                        toast('💗 Moved to wishlist')
                      }}
                      className="text-pink-500 hover:text-pink-700 font-semibold flex items-center gap-1"
                    >
                      <Heart className="w-3.5 h-3.5" /> Move to Wishlist
                    </button>
                    <button
                      onClick={() => {
                        dispatch(removeFromCart({ productId: item.productId, size: item.size }))
                        toast('Item removed')
                      }}
                      className="text-gray-500 hover:text-gray-700 font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="text-right flex-shrink-0">
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(item.product.price * item.quantity)}</p>
                  <p className="text-xs text-gray-400 line-through">{formatPrice(item.product.mrp * item.quantity)}</p>
                  <p className="text-xs font-semibold text-emerald-600 mt-1">
                    Save {formatPrice((item.product.mrp - item.product.price) * item.quantity)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 sticky top-20">
              <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-5">Price Details</h3>

              {/* Coupon */}
              <div className="mb-5">
                <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">Apply Coupon</p>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={couponInput}
                    onChange={e => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm bg-white dark:bg-gray-800 focus:outline-none focus:border-pink-500"
                  />
                  <button
                    onClick={() => handleCoupon(couponInput)}
                    className="px-3 py-2 border border-pink-500 text-pink-500 rounded-lg text-sm font-semibold hover:bg-pink-50 transition-colors"
                  >
                    Apply
                  </button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {COUPON_SUGGESTIONS.map(c => (
                    <button
                      key={c}
                      onClick={() => handleCoupon(c)}
                      className="text-[10px] px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-pink-500 transition-colors"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Price ({items.length} items)</span>
                  <span className="font-semibold">{formatPrice(subtotal + savings)}</span>
                </div>
                <div className="flex justify-between text-sm text-emerald-600 dark:text-emerald-400">
                  <span>Discount</span>
                  <span>−{formatPrice(savings)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Delivery</span>
                  <span className={delivery === 0 ? 'text-emerald-600 font-semibold' : ''}>
                    {delivery === 0 ? 'FREE' : formatPrice(delivery)}
                  </span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {savings > 0 && (
                <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-3 mb-5 text-sm text-emerald-700 dark:text-emerald-300">
                  💰 You save {formatPrice(savings)} on this order!
                </div>
              )}

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 mb-3"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/shop')}
                className="w-full border-2 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-semibold py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </button>
              <p className="text-xs text-gray-500 text-center mt-4">🔒 Secure & Encrypted</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
