import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Zap } from 'lucide-react'
import ProductCard from '../common/ProductCard'
import { getFlashSale } from '../../data/products'

const END_TIME = Date.now() + 8 * 3600000 + 47 * 60000 + 30000

function useCountdown(endTime: number) {
  const [time, setTime] = useState({ h: '00', m: '00', s: '00' })

  useEffect(() => {
    const tick = () => {
      const remaining = Math.max(0, endTime - Date.now())
      const h = Math.floor(remaining / 3600000)
      const m = Math.floor((remaining % 3600000) / 60000)
      const s = Math.floor((remaining % 60000) / 1000)
      setTime({
        h: h.toString().padStart(2, '0'),
        m: m.toString().padStart(2, '0'),
        s: s.toString().padStart(2, '0'),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [endTime])

  return time
}

function TimerBlock({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-white/10 border border-white/20 rounded-xl p-2 md:p-3 min-w-[52px] text-center">
      <div className="text-xl md:text-2xl font-bold text-white tabular-nums">{value}</div>
      <div className="text-[10px] text-white/50 uppercase tracking-wide mt-0.5">{label}</div>
    </div>
  )
}

export default function FlashSale() {
  const navigate = useNavigate()
  const time = useCountdown(END_TIME)
  const products = getFlashSale(10)

  return (
    <section className="bg-gradient-to-br from-gray-950 via-[#1a0a1f] to-gray-900 py-14">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <motion.span
            animate={{ opacity: [1, 0.6, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex items-center gap-1.5 bg-brand-500 text-white px-3 py-1.5 rounded-lg text-sm font-bold uppercase tracking-wide"
          >
            <Zap className="w-4 h-4 fill-white" />
            Flash Sale
          </motion.span>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-white">Today's Best Deals</h2>
          <div className="ml-auto flex gap-2">
            <TimerBlock value={time.h} label="hrs" />
            <TimerBlock value={time.m} label="min" />
            <TimerBlock value={time.s} label="sec" />
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={() => navigate('/shop/sale')}
            className="border-2 border-white/30 hover:border-white text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 hover:bg-white/10"
          >
            View All Flash Deals →
          </button>
        </div>
      </div>
    </section>
  )
}
