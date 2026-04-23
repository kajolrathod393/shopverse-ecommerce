import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, ShoppingBag, Heart, User, Sun, Moon, Menu, X, ChevronDown,
} from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { toggleDarkMode, selectDarkMode, setSearchQuery, selectSearchQuery } from '../../store/slices/uiSlice'
import { selectCartCount } from '../../store/slices/cartSlice'
import { selectWishlistCount } from '../../store/slices/wishlistSlice'
import { selectIsAuthenticated } from '../../store/slices/authSlice'
import { searchProducts } from '../../data/products'
import type { Product } from '../../types'

const NAV_CATEGORIES = [
  { id: 'all',        label: 'New & Trending' },
  { id: 'men',        label: 'Men' },
  { id: 'women',      label: 'Women' },
  { id: 'kids',       label: 'Kids' },
  { id: 'beauty',     label: 'Beauty' },
  { id: 'footwear',   label: 'Footwear' },
  { id: 'accessories',label: 'Accessories' },
  { id: 'sport',      label: 'Sport' },
  { id: 'sale',       label: '🔥 SALE', isSale: true },
]

export default function Navbar() {
  const dispatch       = useAppDispatch()
  const navigate       = useNavigate()
  const location       = useLocation()
  const darkMode       = useAppSelector(selectDarkMode)
  const cartCount      = useAppSelector(selectCartCount)
  const wishlistCount  = useAppSelector(selectWishlistCount)
  const isAuth         = useAppSelector(selectIsAuthenticated)
  const searchQuery    = useAppSelector(selectSearchQuery)

  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [searchOpen,  setSearchOpen]  = useState(false)
  const [suggestions, setSuggestions] = useState<Product[]>([])
  const [localQuery,  setLocalQuery]  = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const activeCategory = location.pathname.split('/')[2] || (location.pathname === '/shop' ? 'all' : '')

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleSearch = (q: string) => {
    setLocalQuery(q)
    if (q.length >= 2) {
      setSuggestions(searchProducts(q).slice(0, 6))
      setSearchOpen(true)
    } else {
      setSuggestions([])
      setSearchOpen(false)
    }
  }

  const submitSearch = (q: string) => {
    if (!q.trim()) return
    dispatch(setSearchQuery(q))
    setSearchOpen(false)
    navigate(`/shop?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 shadow-sm">
      {/* Top announcement strip */}
      <div className="bg-gray-900 dark:bg-black text-white text-xs py-1.5 overflow-hidden">
        <div className="flex gap-16 animate-[marquee_20s_linear_infinite] whitespace-nowrap w-max">
          {['🚚 Free delivery on orders above ₹499', '↩️ 30-day hassle-free returns', '🔒 100% secure payments', '⭐ 5 crore+ happy customers', '🎁 Gift cards available', '🚚 Free delivery on orders above ₹499', '↩️ 30-day hassle-free returns', '🔒 100% secure payments'].map((t, i) => (
            <span key={i} className="mr-16">{t}</span>
          ))}
        </div>
      </div>

      {/* Main nav bar */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-2xl font-bold text-brand-500 tracking-tight flex-shrink-0 mr-2"
        >
          ShopVerse
        </Link>

        {/* Search */}
        <div className="relative flex-1 max-w-xl hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search brands, products, and more…"
            value={localQuery}
            onChange={e => handleSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submitSearch(localQuery)}
            onFocus={() => localQuery.length >= 2 && setSearchOpen(true)}
            onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:border-brand-500 focus:bg-white dark:focus:bg-gray-800 transition-all"
          />

          {/* Search suggestions */}
          <AnimatePresence>
            {searchOpen && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-full mt-1 left-0 right-0 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-card-hover z-50 overflow-hidden"
              >
                {suggestions.map(p => (
                  <button
                    key={p.id}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors"
                    onMouseDown={() => navigate(`/product/${p.id}`)}
                  >
                    <span className="text-2xl w-8 text-center">{p.emoji}</span>
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">{p.name}</div>
                      <div className="text-xs text-gray-400">{p.brand} · ₹{p.price.toLocaleString()}</div>
                    </div>
                  </button>
                ))}
                <button
                  className="w-full text-center py-2.5 text-sm text-brand-500 font-semibold border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
                  onMouseDown={() => submitSearch(localQuery)}
                >
                  See all results for "{localQuery}"
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1 ml-auto">
          {/* Dark mode */}
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="btn-ghost p-2 rounded-xl"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Profile */}
          <Link to={isAuth ? '/profile' : '/auth'} className="btn-ghost flex-col items-center py-2 px-3 hidden md:flex">
            <User className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">{isAuth ? 'Profile' : 'Login'}</span>
          </Link>

          {/* Wishlist */}
          <Link to="/wishlist" className="btn-ghost flex-col items-center py-2 px-3 relative hidden md:flex">
            <Heart className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1.5 bg-brand-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount > 9 ? '9+' : wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="btn-ghost flex-col items-center py-2 px-3 relative hidden md:flex">
            <ShoppingBag className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">Cart</span>
            {cartCount > 0 && (
              <span className="absolute top-1 right-1.5 bg-brand-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </Link>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden btn-ghost p-2 rounded-xl"
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Category strip */}
      <div className="border-t border-gray-100 dark:border-gray-800 overflow-x-auto scrollbar-hide hidden md:block">
        <div className="max-w-[1400px] mx-auto px-6 flex gap-0">
          {NAV_CATEGORIES.map(cat => (
            <Link
              key={cat.id}
              to={cat.id === 'all' ? '/shop' : `/shop/${cat.id}`}
              className={[
                'nav-link px-5 text-sm',
                activeCategory === cat.id || (cat.id === 'all' && location.pathname === '/shop')
                  ? 'nav-link-active'
                  : '',
                (cat as any).isSale ? 'text-brand-500 font-semibold' : '',
              ].join(' ')}
            >
              {cat.label}
            </Link>
          ))}
          <Link
            to="/admin"
            className="nav-link px-5 text-sm text-gray-400 hover:text-gray-600"
          >
            Admin ↗
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800"
          >
            {/* Mobile search */}
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for products..."
                  onChange={e => handleSearch(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && submitSearch(localQuery)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
            <div className="p-4 grid grid-cols-3 gap-2 border-b border-gray-100 dark:border-gray-800">
              <Link to={isAuth ? '/profile' : '/auth'} className="flex flex-col items-center gap-1 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900">
                <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">{isAuth ? 'Profile' : 'Login'}</span>
              </Link>
              <Link to="/wishlist" className="flex flex-col items-center gap-1 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 relative">
                <Heart className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">Wishlist</span>
                {wishlistCount > 0 && <span className="absolute top-2 right-6 bg-brand-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">{wishlistCount}</span>}
              </Link>
              <Link to="/cart" className="flex flex-col items-center gap-1 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 relative">
                <ShoppingBag className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">Cart</span>
                {cartCount > 0 && <span className="absolute top-2 right-6 bg-brand-500 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">{cartCount}</span>}
              </Link>
            </div>
            <nav className="p-4 flex flex-col gap-1">
              {NAV_CATEGORIES.map(cat => (
                <Link
                  key={cat.id}
                  to={cat.id === 'all' ? '/shop' : `/shop/${cat.id}`}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${(cat as any).isSale ? 'text-brand-500' : 'text-gray-700 dark:text-gray-300'} hover:bg-gray-50 dark:hover:bg-gray-900`}
                >
                  {cat.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
