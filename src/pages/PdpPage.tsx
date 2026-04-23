import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Share2, Check, Truck, RotateCcw, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../hooks'
import { addToCart } from '../store/slices/cartSlice'
import { toggleWishlist, selectIsWishlisted } from '../store/slices/wishlistSlice'
import { getProductById, getSimilarProducts } from '../data/products'
import ProductGrid from '../components/common/ProductGrid'
import RatingBadge from '../components/common/RatingBadge'
import { formatPrice, getDeliveryDate } from '../utils'

export default function PdpPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const product = getProductById(Number(id))
  const isWished = useAppSelector(selectIsWishlisted(Number(id)))
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '#000')
  const [pincode, setPincode] = useState('')
  const [deliveryInfo, setDeliveryInfo] = useState<string | null>(null)
  const [activeImg, setActiveImg] = useState(0)
  const [imgError, setImgError] = useState(false)

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-semibold mb-2">Product not found</h2>
        <button onClick={() => navigate('/shop')} className="mt-4 px-6 py-3 bg-pink-500 text-white rounded-xl font-semibold">
          Back to Shopping
        </button>
      </div>
    )
  }

  const similar = getSimilarProducts(product, 4)
  const productImages = product.images?.length ? product.images : [product.emoji]

  const handleAddToCart = () => {
    if (!selectedSize) { toast.error('Please select a size'); return }
    dispatch(addToCart({ product, size: selectedSize, color: selectedColor }))
    toast.success('Added to cart!')
  }

  const handleBuyNow = () => {
    if (!selectedSize) { toast.error('Please select a size'); return }
    dispatch(addToCart({ product, size: selectedSize, color: selectedColor }))
    navigate('/checkout')
  }

  const handleCheckPincode = () => {
    if (pincode.length !== 6 || !/^\d+$/.test(pincode)) { toast.error('Enter a valid 6-digit pincode'); return }
    setDeliveryInfo(`Free delivery by ${getDeliveryDate(2)}`)
    toast.success('Delivery available!')
  }

  return (
    <>
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Breadcrumb */}
        <p className="text-xs text-gray-500 mb-6">
          Home /
          <span className="cursor-pointer hover:text-pink-500 mx-1" onClick={() => navigate(`/shop/${product.category}`)}>
            {product.category}
          </span> /
          <span className="text-gray-800 dark:text-gray-200 ml-1">{product.name}</span>
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden mb-4 h-96 md:h-[500px] flex items-center justify-center">
              {!imgError ? (
                <img
                  src={productImages[activeImg]}
                  alt={product.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-gray-400 text-center">
                  <ShoppingBag className="w-16 h-16 mx-auto mb-2 opacity-30" />
                  <p>Image not available</p>
                </div>
              )}
            </div>
            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto">
              {productImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => { setActiveImg(i); setImgError(false) }}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${activeImg === i ? 'border-pink-500' : 'border-transparent'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm font-semibold text-gray-400 uppercase mb-2">{product.brand}</p>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{product.name}</h1>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => { dispatch(toggleWishlist(product)); toast(isWished ? 'Removed from wishlist' : '❤️ Added to wishlist!') }}
                className={`p-3 rounded-full transition-all ${isWished ? 'bg-red-100 text-red-500' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 hover:text-red-500'}`}
              >
                <Heart className={`w-6 h-6 ${isWished ? 'fill-current' : ''}`} />
              </motion.button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5 pb-5 border-b border-gray-200 dark:border-gray-800">
              <RatingBadge rating={product.rating} count={product.reviewCount} size="lg" />
              <span className="text-sm text-gray-500">{product.salesCount.toLocaleString()} sold this week</span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-4">
              <div className="text-4xl font-bold text-gray-900 dark:text-white">{formatPrice(product.price)}</div>
              <div className="text-xl text-gray-400 line-through">{formatPrice(product.mrp)}</div>
              <div className="text-xl font-bold text-green-600 ml-auto">{product.discount}% OFF</div>
            </div>

            {/* Offers */}
            <div className="bg-pink-50 dark:bg-pink-900/10 rounded-xl p-4 mb-6 border border-pink-200 dark:border-pink-800">
              <h4 className="font-semibold text-pink-900 dark:text-pink-100 mb-3 text-sm">Available Offers</h4>
              <div className="space-y-1.5 text-sm text-pink-800 dark:text-pink-200">
                <p>10% off on Axis Bank Credit Card</p>
                <p>Buy 2 get ₹200 off — Code: SHOPVERSE10</p>
                <p>Free delivery on prepaid orders above ₹499</p>
              </div>
            </div>

            {/* Colors */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Select Color</p>
              <div className="flex gap-3">
                {product.colors.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === c ? 'scale-110 border-pink-500 shadow-lg' : 'border-gray-300 dark:border-gray-600'}`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Select Size</p>
                <button onClick={() => toast('XS:32 S:34 M:36 L:38 XL:40 XXL:42')} className="text-xs text-pink-500 hover:underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2.5 rounded-lg border-2 font-medium transition-all text-sm ${
                      selectedSize === s
                        ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white'
                        : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-500'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Pincode */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Check delivery</p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter 6-digit pincode"
                  maxLength={6}
                  value={pincode}
                  onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500"
                />
                <button onClick={handleCheckPincode} className="px-4 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-semibold text-sm hover:opacity-90">
                  Check
                </button>
              </div>
              {deliveryInfo && (
                <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2 mt-2">
                  <Check className="w-4 h-4" /> {deliveryInfo}
                </p>
              )}
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-4">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-xl transition-colors text-lg"
              >
                Add to Cart
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleBuyNow}
                className="flex-1 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold py-4 rounded-xl hover:opacity-90 transition-colors text-lg"
              >
                Buy Now
              </motion.button>
            </div>

            {/* Info boxes */}
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3">
                <Truck className="w-4 h-4 mx-auto mb-1.5 text-pink-500" />
                <p className="font-semibold">Free Delivery</p>
                <p className="text-gray-500">On orders ₹499+</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3">
                <RotateCcw className="w-4 h-4 mx-auto mb-1.5 text-pink-500" />
                <p className="font-semibold">30-Day Returns</p>
                <p className="text-gray-500">Hassle-free</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3">
                <Share2 className="w-4 h-4 mx-auto mb-1.5 text-pink-500" />
                <p className="font-semibold">Share</p>
                <button onClick={() => toast('Link copied!')} className="text-pink-500 underline">Copy Link</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      <section className="max-w-[1400px] mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">Similar Products</h2>
        <ProductGrid products={similar} columns={4} />
      </section>
    </>
  )
}
