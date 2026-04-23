import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const CATEGORIES = [
  {
    id: 'women', name: 'Women',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=200&fit=crop&q=80',
    bg: 'from-rose-50 to-pink-100 dark:from-rose-900/20 dark:to-pink-900/20',
    border: 'border-rose-200 dark:border-rose-800'
  },
  {
    id: 'men', name: 'Men',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=200&h=200&fit=crop&q=80',
    bg: 'from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20',
    border: 'border-blue-200 dark:border-blue-800'
  },
  {
    id: 'kids', name: 'Kids',
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=200&h=200&fit=crop&q=80',
    bg: 'from-amber-50 to-yellow-100 dark:from-amber-900/20 dark:to-yellow-900/20',
    border: 'border-amber-200 dark:border-amber-800'
  },
  {
    id: 'beauty', name: 'Beauty',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=200&h=200&fit=crop&q=80',
    bg: 'from-fuchsia-50 to-purple-100 dark:from-fuchsia-900/20 dark:to-purple-900/20',
    border: 'border-fuchsia-200 dark:border-fuchsia-800'
  },
  {
    id: 'footwear', name: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop&q=80',
    bg: 'from-emerald-50 to-green-100 dark:from-emerald-900/20 dark:to-green-900/20',
    border: 'border-emerald-200 dark:border-emerald-800'
  },
  {
    id: 'accessories', name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=200&h=200&fit=crop&q=80',
    bg: 'from-violet-50 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20',
    border: 'border-violet-200 dark:border-violet-800'
  },
  {
    id: 'sport', name: 'Sport',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&q=80',
    bg: 'from-sky-50 to-cyan-100 dark:from-sky-900/20 dark:to-cyan-900/20',
    border: 'border-sky-200 dark:border-sky-800'
  },
]

export default function CategoryGrid() {
  const navigate = useNavigate()

  return (
    <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
      {CATEGORIES.map((cat, i) => (
        <motion.button
          key={cat.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ y: -4 }}
          onClick={() => navigate(`/shop/${cat.id}`)}
          className="flex flex-col items-center gap-2 group"
        >
          <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 ${cat.border} transition-all duration-200 group-hover:shadow-lg group-hover:scale-105`}>
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-brand-500 transition-colors">
            {cat.name}
          </span>
        </motion.button>
      ))}
    </div>
  )
}
