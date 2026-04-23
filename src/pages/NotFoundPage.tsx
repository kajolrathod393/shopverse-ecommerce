import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-8xl mb-6 inline-block"
        >
          🔍
        </motion.div>
        <h1 className="font-display text-5xl font-bold text-gray-900 dark:text-white mb-3">
          404
        </h1>
        <p className="text-2xl text-gray-600 dark:text-gray-400 mb-2">
          Page not found
        </p>
        <p className="text-gray-500 dark:text-gray-500 mb-8 max-w-md">
          The page you're looking for doesn't exist. Let's get you back to shopping!
        </p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Go to Home
          </button>
          <button
            onClick={() => navigate('/shop')}
            className="btn-outline"
          >
            Continue Shopping
          </button>
        </div>
      </motion.div>
    </div>
  )
}
