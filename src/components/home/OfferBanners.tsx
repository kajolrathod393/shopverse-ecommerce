import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

const BANNERS = [
  {
    tag: "Women's Edit",
    title: 'Up to 70% Off',
    sub: 'On top international brands',
    cta: 'Shop Now',
    category: 'women',
    gradient: 'bg-gradient-to-br from-brand-500 to-rose-600',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&h=220&fit=crop&q=80',
  },
  {
    tag: 'New Arrivals',
    title: "Summer '25 Collection",
    sub: 'Fresh drops every Tuesday',
    cta: 'Explore',
    category: 'all',
    gradient: 'bg-gradient-to-br from-gray-900 to-purple-900',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=200&h=220&fit=crop&q=80',
  },
  {
    tag: 'Flash Deal',
    title: 'Footwear Fiesta',
    sub: 'Up to 60% off Nike & Adidas',
    cta: 'Grab Now',
    category: 'footwear',
    gradient: 'bg-gradient-to-br from-amber-500 to-orange-500',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=220&fit=crop&q=80',
  },
]

export default function OfferBanners() {
  const navigate = useNavigate()

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {BANNERS.map((banner, i) => (
        <motion.div
          key={i}
          whileHover={{ y: -4, scale: 1.01 }}
          transition={{ duration: 0.2 }}
          onClick={() => navigate(banner.category === 'all' ? '/shop' : `/shop/${banner.category}`)}
          className={`${banner.gradient} rounded-3xl cursor-pointer relative overflow-hidden min-h-[180px] flex justify-between items-stretch`}
        >
          {/* Text side */}
          <div className="p-7 flex flex-col justify-between flex-1">
            <div>
              <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm mb-3">
                {banner.tag}
              </span>
              <h3 className="font-display text-2xl font-bold text-white leading-tight mb-1">
                {banner.title}
              </h3>
              <p className="text-white/75 text-sm">{banner.sub}</p>
            </div>
            <button className="inline-flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-xl text-sm font-semibold w-fit mt-4 hover:bg-gray-50 transition-colors">
              {banner.cta} →
            </button>
          </div>

          {/* Image side */}
          <div className="w-36 flex-shrink-0 relative overflow-hidden">
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/20" />
          </div>
        </motion.div>
      ))}
    </div>
  )
}
