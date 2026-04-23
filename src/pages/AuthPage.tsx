import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, User, Mail, Phone, Lock } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch } from '../hooks'
import { mockLogin } from '../store/slices/authSlice'

type Tab = 'login' | 'signup'

const FEATURE_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=400&fit=crop&q=80', label: 'Women' },
  { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=400&fit=crop&q=80', label: 'Footwear' },
  { src: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=400&fit=crop&q=80', label: 'Accessories' },
]

export default function AuthPage() {
  const dispatch  = useAppDispatch()
  const navigate  = useNavigate()
  const [tab, setTab]         = useState<Tab>('login')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleLogin = () => {
    setLoading(true)
    setTimeout(() => {
      dispatch(mockLogin())
      toast.success('Logged in successfully!')
      navigate('/profile')
      setLoading(false)
    }, 800)
  }

  const handleSignup = () => {
    setLoading(true)
    setTimeout(() => {
      dispatch(mockLogin())
      toast.success('Welcome to ShopVerse!')
      navigate('/shop')
      setLoading(false)
    }, 800)
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-10 bg-gray-50 dark:bg-gray-950">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-4xl grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl"
      >
        {/* Left — Real fashion images */}
        <div className="hidden md:block relative bg-gray-900">
          {/* Image grid */}
          <div className="absolute inset-0 grid grid-cols-3 gap-0.5 opacity-70">
            {FEATURE_IMAGES.map((img, i) => (
              <img
                key={i}
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover"
              />
            ))}
          </div>

          {/* Overlay text */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent flex flex-col justify-end p-10">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-3">ShopVerse</h2>
              <p className="text-white/80 text-lg mb-6">India's most-loved fashion destination</p>
              <div className="space-y-3">
                {[
                  { icon: '✨', text: 'Exclusive member deals & early access' },
                  { icon: '🚚', text: 'Free delivery on your first order' },
                  { icon: '↩️', text: 'Hassle-free 30-day returns' },
                  { icon: '🎁', text: 'Birthday & anniversary surprises' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm text-white/90">{item.text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2">
                <div className="flex -space-x-2">
                  {['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&q=80',
                  ].map((src, i) => (
                    <img key={i} src={src} alt="" className="w-8 h-8 rounded-full border-2 border-gray-900 object-cover" />
                  ))}
                </div>
                <p className="text-xs text-white/70">Join 5 crore+ fashion lovers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div className="bg-white dark:bg-gray-900 p-8 md:p-10">
          {/* Tabs */}
          <div className="flex gap-0 mb-8 border-b border-gray-200 dark:border-gray-700">
            {(['login', 'signup'] as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-3 text-sm font-bold uppercase tracking-wide transition-all border-b-2 -mb-px ${
                  tab === t
                    ? 'border-pink-500 text-pink-500'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-400'
                }`}
              >
                {t === 'login' ? 'Login' : 'Sign Up'}
              </button>
            ))}
          </div>

          {tab === 'login' ? (
            <motion.div key="login" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Welcome back!</h3>
              <div className="space-y-4">
                {/* Email */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Email / Mobile</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      defaultValue="rahul@example.com"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type={showPass ? 'text' : 'password'}
                      defaultValue="password123"
                      className="w-full pl-10 pr-10 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(v => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <button onClick={() => toast('Password reset link sent!')} className="text-sm text-pink-500 hover:text-pink-700 font-semibold">
                    Forgot password?
                  </button>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogin}
                  disabled={loading}
                  className="w-full bg-pink-500 hover:bg-pink-600 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-colors"
                >
                  {loading ? 'Logging in...' : 'Login Securely'}
                </motion.button>

                <p className="text-center text-sm text-gray-500">
                  New to ShopVerse?{' '}
                  <button onClick={() => setTab('signup')} className="text-pink-500 font-semibold hover:underline">Create account</button>
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div key="signup" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Create account</h3>
              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder="Your full name" className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500 transition-colors" />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="email" placeholder="your@email.com" className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500 transition-colors" />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Mobile Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="tel" placeholder="10-digit mobile" className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500 transition-colors" />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">Create Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type={showPass ? 'text' : 'password'} placeholder="Min. 8 characters" className="w-full pl-10 pr-10 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500 transition-colors" />
                    <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSignup}
                  disabled={loading}
                  className="w-full bg-pink-500 hover:bg-pink-600 disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-colors"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                </motion.button>

                <p className="text-center text-sm text-gray-500">
                  Already have an account?{' '}
                  <button onClick={() => setTab('login')} className="text-pink-500 font-semibold hover:underline">Login</button>
                </p>
              </div>
            </motion.div>
          )}

          {/* Demo hint */}
          <div className="mt-6 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-xs text-gray-500 text-center">
            Demo: <span className="font-semibold text-gray-700 dark:text-gray-300">rahul@example.com</span> / <span className="font-semibold text-gray-700 dark:text-gray-300">password123</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
