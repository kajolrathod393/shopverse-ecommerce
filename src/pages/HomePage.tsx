import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import SectionHeader from '../components/common/SectionHeader'
import ProductGrid from '../components/common/ProductGrid'
import HeroBanner from '../components/home/HeroBanner'
import CategoryGrid from '../components/home/CategoryGrid'
import FlashSale from '../components/home/FlashSale'
import OfferBanners from '../components/home/OfferBanners'
import BrandShowcase from '../components/home/BrandShowcase'
import Testimonials from '../components/home/Testimonials'
import { getTrending, getNewArrivals, getBestSellers } from '../data/products'
import toast from 'react-hot-toast'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <>
      {/* Hero */}
      <HeroBanner />

      {/* Announcement strip */}
      <div className="bg-gray-900 dark:bg-black text-white py-3 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex gap-8 overflow-x-auto scrollbar-hide text-sm whitespace-nowrap">
            {['🚚 Free delivery on orders above ₹499', '↩️ 30-day hassle-free returns', '🔒 100% secure payments', '⭐ 5 crore+ happy customers', '🎁 Gift cards available'].map((text, i) => (
              <span key={i} className="opacity-80">{text}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="max-w-[1400px] mx-auto px-6 py-14">
        <SectionHeader title="Shop by Category" subtitle="Explore our curated collections" />
        <CategoryGrid />
      </section>

      {/* Trending */}
      <section className="max-w-[1400px] mx-auto px-6 py-8">
        <SectionHeader
          title="Trending Now 🔥"
          subtitle="What everyone is buying"
          seeAllLink="/shop"
          seeAllLabel="See All"
        />
        <ProductGrid products={getTrending(8)} columns={4} />
      </section>

      {/* Flash Sale */}
      <FlashSale />

      {/* Offer Banners */}
      <section className="max-w-[1400px] mx-auto px-6 py-14">
        <OfferBanners />
      </section>

      {/* New Arrivals */}
      <section className="max-w-[1400px] mx-auto px-6 py-8">
        <SectionHeader
          title="New Arrivals ✨"
          subtitle="Just dropped — be first to wear it"
          seeAllLink="/shop"
        />
        <ProductGrid products={getNewArrivals(8)} columns={4} />
      </section>

      {/* Brands */}
      <section className="max-w-[1400px] mx-auto px-6 py-8">
        <SectionHeader title="Top Brands" />
        <BrandShowcase />
      </section>

      {/* Best Sellers */}
      <section className="max-w-[1400px] mx-auto px-6 py-8">
        <SectionHeader
          title="Best Sellers 👑"
          subtitle="Customer favourites, week after week"
          seeAllLink="/shop"
        />
        <ProductGrid products={getBestSellers(8)} columns={4} />
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-14">
        <div className="max-w-[1400px] mx-auto px-6">
          <SectionHeader title="What Our Customers Say 💬" />
          <Testimonials />
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-950 text-white py-16">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-bold mb-3"
          >
            Stay in the Loop
          </motion.h2>
          <p className="text-white/70 mb-8">
            Get exclusive deals, early access to sales, and style inspiration delivered to your inbox.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-2"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors"
            />
            <button
              onClick={() => toast.success('🎉 Subscribed! Check your inbox for a welcome surprise.')}
              className="px-7 py-3.5 bg-brand-500 hover:bg-brand-700 rounded-xl font-semibold transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
