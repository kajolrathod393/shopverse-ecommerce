import { motion } from 'framer-motion'
import { TESTIMONIALS } from '../../data/products'

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {TESTIMONIALS.map((t, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6"
        >
          <div className="text-amber-400 text-sm mb-3">{'★'.repeat(t.rating)}</div>
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed italic mb-5">
            "{t.text}"
          </p>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-brand-500 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
              {t.avatar}
            </div>
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">{t.author}</div>
              <div className="text-xs text-gray-400">{t.city} · Verified Buyer ✓</div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
