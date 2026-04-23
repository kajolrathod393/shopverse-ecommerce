import { motion } from 'framer-motion'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Check, Package, Truck } from 'lucide-react'
import { getDeliveryDate } from '../utils'

export default function OrderSuccess() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId') || 'SV' + Date.now().toString().slice(-7)

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-emerald-950/20 dark:to-gray-950 flex items-center justify-center p-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="max-w-[500px] w-full text-center"
      >
        {/* Icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-20 h-20 mx-auto bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-6"
        >
          <Check className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-2"
        >
          Order Placed!
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 dark:text-gray-400 mb-6"
        >
          Your order has been confirmed and payment has been received
        </motion.p>

        {/* Order ID */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-50 dark:bg-gray-900 border-2 border-emerald-500 rounded-2xl p-6 mb-8"
        >
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">Order ID</p>
          <p className="font-display text-3xl font-bold text-emerald-600 dark:text-emerald-400">#{orderId}</p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-4 mb-8 text-left"
        >
          {[
            { step: 1, icon: Check, title: 'Order Confirmed', desc: 'Payment received successfully', done: true },
            { step: 2, icon: Package, title: 'Packing', desc: 'Usually within 24 hours', done: false },
            { step: 3, icon: Truck, title: 'Shipped', desc: `Expected by ${getDeliveryDate(3)}`, done: false },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="flex gap-4"
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${item.done ? 'bg-emerald-500' : 'bg-gray-200 dark:bg-gray-800'}`}>
                <item.icon className={`w-5 h-5 ${item.done ? 'text-white' : 'text-gray-600 dark:text-gray-400'}`} />
              </div>
              <div className="flex-1 pt-0.5">
                <p className="font-semibold text-gray-900 dark:text-white">{item.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-8 text-left"
        >
          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-2">📧 What's Next</p>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            A confirmation email with order details has been sent to your registered email. You can track your order in <span className="font-semibold">"My Orders"</span> section.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col gap-3"
        >
          <button
            onClick={() => navigate('/profile/orders')}
            className="w-full bg-brand-500 hover:bg-brand-700 text-white font-bold py-3.5 rounded-xl transition-colors"
          >
            Track Order
          </button>
          <button
            onClick={() => navigate('/shop')}
            className="w-full border-2 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
          </button>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xs text-gray-500 dark:text-gray-400 mt-6"
        >
          Thank you for shopping with ShopVerse! 💚
        </motion.p>
      </motion.div>
    </div>
  )
}
