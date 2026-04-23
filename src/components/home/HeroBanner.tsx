import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const SLIDES = [
  {
    label: 'New Season Drop',
    title: "Summer '25\nLookbook Is Here",
    subtitle: "Discover the season's boldest trends. Premium brands, unbeatable prices, and next-day delivery across India.",
    cta1: { text: 'Shop Women', path: '/shop/women' },
    cta2: { text: 'Shop Men', path: '/shop/men' },
    gradient: 'from-[#14142B] via-[#2d1f4e] to-[#3d1a3a]',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=380&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=300&h=380&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=380&fit=crop&q=80',
    ],
  },
  {
    label: 'Flash Sale Live',
    title: "Up to 70% Off\nTop Brands",
    subtitle: "Limited time deals on Nike, Zara, H&M, Levi's, and more. Don't miss out — ends tonight.",
    cta1: { text: 'Shop Sale', path: '/shop/sale' },
    cta2: { text: 'View Deals', path: '/shop' },
    gradient: 'from-[#1a0a0f] via-[#4a0a20] to-[#2d0a10]',
    images: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=380&fit=crop&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=380&fit=crop&q=80',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=380&fit=crop&q=80',
    ],
  },
  {
    label: 'New Arrivals',
    title: "Fresh Styles\nJust Landed",
    subtitle: 'Be the first to wear the latest. New drops every week from your favourite brands.',
    cta1: { text: 'Shop Now', path: '/shop' },
    cta2: { text: 'New Arrivals', path: '/shop' },
    gradient: 'from-[#0a1a0a] via-[#0d2e1a] to-[#0a1f10]',
    images: [
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=380&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&h=380&fit=crop&q=80',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=380&fit=crop&q=80',
    ],
  },
]

export default function HeroBanner() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent(c => (c + 1) % SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1)
    setCurrent(idx)
  }

  const slide = SLIDES[current]

  return (
    <section className={`relative overflow-hidden bg-gradient-to-br ${slide.gradient} transition-all duration-700`} style={{ minHeight: '420px' }}>
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="max-w-[1400px] mx-auto px-6 py-16 md:py-20 grid md:grid-cols-2 gap-10 items-center"
        >
          {/* Text */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-block bg-brand-500 text-white px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            >
              {slide.label}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-4"
            >
              {slide.title.split('\n').map((line, i) => (
                <span key={i}>
                  {i === 1 ? <span className="text-brand-400">{line}</span> : line}
                  {i === 0 && <br />}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-white/70 text-base md:text-lg mb-8 max-w-lg leading-relaxed"
            >
              {slide.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={() => navigate(slide.cta1.path)}
                className="bg-brand-500 hover:bg-brand-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                {slide.cta1.text}
              </button>
              <button
                onClick={() => navigate(slide.cta2.path)}
                className="border-2 border-white/30 hover:border-white/70 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:bg-white/10"
              >
                {slide.cta2.text}
              </button>
            </motion.div>

            {/* Dots */}
            <div className="flex gap-2 mt-8">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-7 bg-white' : 'w-2 bg-white/30'}`}
                />
              ))}
            </div>
          </div>

          {/* Real Images */}
          <div className="hidden md:flex gap-4 justify-center">
            {slide.images.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex-1 max-w-[160px] rounded-2xl overflow-hidden border border-white/10 cursor-pointer hover:-translate-y-2 transition-transform duration-200"
                onClick={() => navigate(slide.cta1.path)}
              >
                <img
                  src={src}
                  alt="Fashion"
                  className="w-full h-52 object-cover"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev / Next */}
      <button
        onClick={() => goTo((current - 1 + SLIDES.length) % SLIDES.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => goTo((current + 1) % SLIDES.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </section>
  )
}
