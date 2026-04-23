import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BRAND_LIST } from '../../data/products'

export default function BrandShowcase() {
  const navigate = useNavigate()

  return (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
      {BRAND_LIST.map((brand, i) => (
        <motion.button
          key={brand.name}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate('/shop')}
          className="flex items-center gap-3 px-5 py-3 border-2 border-gray-100 dark:border-gray-800 rounded-2xl hover:border-brand-300 dark:hover:border-brand-700 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-all duration-200 whitespace-nowrap flex-shrink-0 cursor-pointer"
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: brand.bg, color: brand.color }}
          >
            {brand.initials}
          </div>
          <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">{brand.name}</span>
        </motion.button>
      ))}
    </div>
  )
}
