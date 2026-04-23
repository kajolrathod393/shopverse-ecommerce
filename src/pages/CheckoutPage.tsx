import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, MapPin, CreditCard, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../hooks'
import { selectCartItems, selectCartSubtotal, selectDeliveryCharge, clearCart } from '../store/slices/cartSlice'
import { placeOrder } from '../store/slices/ordersSlice'
import { formatPrice, generateOrderId } from '../utils'

type Step = 1 | 2 | 3

const PAYMENT_METHODS = [
  { id: 'upi',        icon: '📱', label: 'UPI Payment',        desc: 'PhonePe, GPay, Paytm, BHIM' },
  { id: 'card',       icon: '💳', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay, Amex' },
  { id: 'netbanking', icon: '🏦', label: 'Net Banking',         desc: 'All major Indian banks' },
  { id: 'wallet',     icon: '👛', label: 'ShopVerse Wallet',    desc: 'Balance: ₹0.00' },
  { id: 'cod',        icon: '💵', label: 'Cash on Delivery',    desc: 'Pay when your order arrives' },
]

const FALLBACK_IMGS: Record<string, string> = {
  women:       'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=60&h=60&fit=crop&q=80',
  men:         'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=60&h=60&fit=crop&q=80',
  kids:        'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=60&h=60&fit=crop&q=80',
  beauty:      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=60&h=60&fit=crop&q=80',
  footwear:    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=60&h=60&fit=crop&q=80',
  accessories: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=60&h=60&fit=crop&q=80',
  sport:       'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=60&h=60&fit=crop&q=80',
  sale:        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=60&h=60&fit=crop&q=80',
}

function ProductThumb({ src, category, name, size = 'sm' }: { src: string; category: string; name: string; size?: 'sm' | 'md' }) {
  const dim = size === 'sm' ? 'w-12 h-12' : 'w-14 h-14'
  return (
    <div className={`${dim} rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-700 flex-shrink-0 border border-gray-100 dark:border-gray-600`}>
      <img
        src={src}
        alt={name}
        className="w-full h-full object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).src = FALLBACK_IMGS[category] || FALLBACK_IMGS.women
        }}
      />
    </div>
  )
}

export default function CheckoutPage() {
  const dispatch  = useAppDispatch()
  const navigate  = useNavigate()
  const items     = useAppSelector(selectCartItems)
  const subtotal  = useAppSelector(selectCartSubtotal)
  const delivery  = useAppSelector(selectDeliveryCharge)
  const total     = subtotal + delivery

  const [step, setStep] = useState<Step>(1)
  const [selectedPayment, setSelectedPayment] = useState('upi')
  const [formData, setFormData] = useState({
    firstName: 'Rahul', lastName: 'Sharma',
    phone: '9876543210', line1: '42, Green Park Colony',
    line2: '', city: 'New Delhi', state: 'Delhi', pincode: '110016',
  })

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
          <button onClick={() => navigate('/shop')} className="px-6 py-3 bg-pink-500 text-white font-bold rounded-xl">Continue Shopping</button>
        </div>
      </div>
    )
  }

  const handlePlaceOrder = () => {
    const orderId = generateOrderId()
    const now = new Date()
    const dateStr = now.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

    // Save order to Redux store
    dispatch(placeOrder({
      id: orderId,
      items: [...items],
      total,
      status: 'processing',
      placedAt: dateStr,
      address: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        line1: formData.line1,
        city: formData.city,
        pincode: formData.pincode,
        phone: formData.phone,
      },
      paymentMethod: PAYMENT_METHODS.find(m => m.id === selectedPayment)?.label || selectedPayment,
    }))

    dispatch(clearCart())
    navigate(`/order-success?orderId=${orderId}`)
    toast.success('Order placed successfully!')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 md:gap-8 mb-10">
          {[{ num: 1, label: 'Address' }, { num: 2, label: 'Payment' }, { num: 3, label: 'Review' }].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ backgroundColor: step >= s.num ? '#ec4899' : '#e5e7eb' }}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold cursor-pointer"
                  onClick={() => s.num < step && setStep(s.num as Step)}
                >
                  {step > s.num ? <Check className="w-5 h-5" /> : s.num}
                </motion.div>
                <span className="text-xs mt-1 text-gray-500 hidden md:block">{s.label}</span>
              </div>
              {i < 2 && <div className={`h-1 w-12 md:w-24 mx-2 rounded ${step > s.num ? 'bg-pink-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Form */}
          <div className="md:col-span-2">
            <AnimatePresence mode="wait">

              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <MapPin className="w-6 h-6 text-pink-500" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Delivery Address</h2>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    {[{ key: 'firstName', label: 'First Name' }, { key: 'lastName', label: 'Last Name' }, { key: 'phone', label: 'Mobile Number' }, { key: 'pincode', label: 'Pincode' }].map(f => (
                      <div key={f.key}>
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">{f.label}</label>
                        <input type="text" value={formData[f.key as keyof typeof formData]} onChange={e => setFormData(p => ({ ...p, [f.key]: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500"
                        />
                      </div>
                    ))}
                  </div>
                  {[{ key: 'line1', label: 'Address Line 1' }, { key: 'line2', label: 'Address Line 2 (Optional)' }].map(f => (
                    <div key={f.key} className="mb-4">
                      <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">{f.label}</label>
                      <input type="text" value={formData[f.key as keyof typeof formData]} onChange={e => setFormData(p => ({ ...p, [f.key]: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[{ key: 'city', label: 'City' }, { key: 'state', label: 'State' }].map(f => (
                      <div key={f.key}>
                        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">{f.label}</label>
                        <input type="text" value={formData[f.key as keyof typeof formData]} onChange={e => setFormData(p => ({ ...p, [f.key]: e.target.value }))}
                          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500"
                        />
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setStep(2)} className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2">
                    Continue to Payment <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <CreditCard className="w-6 h-6 text-pink-500" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Payment Method</h2>
                  </div>
                  <div className="space-y-3 mb-8">
                    {PAYMENT_METHODS.map(method => (
                      <button key={method.id} onClick={() => setSelectedPayment(method.id)}
                        className={`w-full flex items-center gap-4 p-4 border-2 rounded-xl transition-all ${
                          selectedPayment === method.id ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-pink-300'
                        }`}
                      >
                        <span className="text-2xl">{method.icon}</span>
                        <div className="text-left flex-1">
                          <p className="font-semibold text-gray-900 dark:text-white">{method.label}</p>
                          <p className="text-xs text-gray-500">{method.desc}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPayment === method.id ? 'border-pink-500 bg-pink-500' : 'border-gray-300'}`}>
                          {selectedPayment === method.id && <Check className="w-3 h-3 text-white" />}
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)} className="flex-1 border-2 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3 rounded-xl">← Back</button>
                    <button onClick={() => setStep(3)} className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                      Review Order <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Order Review</h2>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Delivering to</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{formData.firstName} {formData.lastName}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{formData.line1}, {formData.city} - {formData.pincode}</p>
                    <p className="text-xs text-gray-500 mt-1">{formData.phone}</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-6">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Payment via</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{PAYMENT_METHODS.find(m => m.id === selectedPayment)?.label}</p>
                  </div>
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Order Items ({items.length})</p>
                    <div className="space-y-3">
                      {items.map(item => (
                        <div key={`${item.productId}-${item.size}`} className="flex items-center gap-3">
                          <ProductThumb src={item.product.emoji} category={item.product.category} name={item.product.name} size="md" />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{item.product.brand} — {item.product.name}</p>
                            <p className="text-xs text-gray-500">Size: {item.size} · Qty: {item.quantity}</p>
                          </div>
                          <p className="font-bold text-gray-900 dark:text-white">{formatPrice(item.product.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 bg-gray-50 dark:bg-gray-700 p-4 rounded-xl mb-6">
                    <div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                    <div className="flex justify-between text-sm"><span>Delivery</span><span className={delivery === 0 ? 'text-emerald-600 font-semibold' : ''}>{delivery === 0 ? 'FREE' : formatPrice(delivery)}</span></div>
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-2 flex justify-between font-bold"><span>Total</span><span className="text-lg">{formatPrice(total)}</span></div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setStep(2)} className="flex-1 border-2 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3 rounded-xl">← Back</button>
                    <button onClick={handlePlaceOrder} className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl">
                      Place Order · {formatPrice(total)}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sticky top-20">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map(item => (
                  <div key={`${item.productId}-${item.size}`} className="flex gap-3 items-center">
                    <ProductThumb src={item.product.emoji} category={item.product.category} name={item.product.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-xs text-gray-900 dark:text-white truncate">{item.product.name}</p>
                      <p className="text-xs text-gray-500">×{item.quantity}</p>
                    </div>
                    <p className="font-bold text-xs text-gray-900 dark:text-white">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-gray-200 dark:border-gray-700 pt-4 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span className={delivery === 0 ? 'text-emerald-600 font-semibold' : 'font-semibold'}>{delivery === 0 ? 'FREE' : formatPrice(delivery)}</span></div>
                <div className="flex justify-between text-base font-bold border-t border-gray-200 dark:border-gray-700 pt-2"><span>Total</span><span>{formatPrice(total)}</span></div>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">🔒 Secure & Encrypted</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
