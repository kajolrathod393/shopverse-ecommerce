import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { LogOut, Package, Heart, MapPin, Settings, CreditCard, Bell } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../hooks'
import { logout, selectUser } from '../store/slices/authSlice'
import { selectWishlistItems } from '../store/slices/wishlistSlice'
import { selectOrders } from '../store/slices/ordersSlice'
import { MOCK_ADDRESSES } from '../data/mockOrders'
import { formatPrice } from '../utils'

const FALLBACK_IMGS: Record<string, string> = {
  women:       'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=80&h=80&fit=crop&q=80',
  men:         'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=80&h=80&fit=crop&q=80',
  kids:        'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=80&h=80&fit=crop&q=80',
  beauty:      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=80&h=80&fit=crop&q=80',
  footwear:    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop&q=80',
  accessories: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=80&h=80&fit=crop&q=80',
  sport:       'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=80&h=80&fit=crop&q=80',
  sale:        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=80&h=80&fit=crop&q=80',
}

const STATUS_STYLES: Record<string, string> = {
  processing: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  confirmed:  'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  shipped:    'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  delivered:  'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  cancelled:  'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
}

const STATUS_LABELS: Record<string, string> = {
  processing: '⏳ Processing',
  confirmed:  '✓ Confirmed',
  shipped:    '🚚 Shipped',
  delivered:  '✓ Delivered',
  cancelled:  '✕ Cancelled',
}

const SECTIONS = [
  { id: 'orders',        label: 'My Orders',       icon: Package },
  { id: 'wishlist',      label: 'Wishlist',         icon: Heart },
  { id: 'addresses',     label: 'Saved Addresses',  icon: MapPin },
  { id: 'settings',      label: 'Profile Settings', icon: Settings },
  { id: 'payments',      label: 'Payment Methods',  icon: CreditCard },
  { id: 'notifications', label: 'Notifications',    icon: Bell },
]

type Section = 'orders' | 'wishlist' | 'addresses' | 'settings' | 'payments' | 'notifications'

export default function ProfilePage() {
  const dispatch  = useAppDispatch()
  const navigate  = useNavigate()
  const { section: paramSection } = useParams<{ section?: string }>()
  const user      = useAppSelector(selectUser)
  const wishlist  = useAppSelector(selectWishlistItems)
  const orders    = useAppSelector(selectOrders)
  const [section, setSection] = useState<Section>((paramSection as Section) || 'orders')

  if (!user) {
    return (
      <div className="max-w-[1400px] mx-auto px-6 py-12 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-semibold mb-4">Please log in first</h2>
        <button onClick={() => navigate('/auth')} className="px-6 py-3 bg-pink-500 text-white font-bold rounded-xl">Go to Login</button>
      </div>
    )
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <div className="grid md:grid-cols-4 gap-6">

        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 mb-6 text-center">
            <div className="w-16 h-16 rounded-full bg-pink-500 text-white flex items-center justify-center text-xl font-bold mb-3 mx-auto">
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <p className="font-semibold text-gray-900 dark:text-white">{user.name}</p>
            <p className="text-xs text-gray-500 mt-1">{user.email}</p>
            <p className="text-xs text-gray-500 mt-0.5">Member since {user.memberSince}</p>
            <div className="bg-pink-50 dark:bg-pink-900/20 rounded-lg p-2 mt-4">
              <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">ShopVerse Coins</p>
              <p className="text-lg font-bold text-pink-500">{user.drip_coins.toLocaleString()}</p>
            </div>
          </div>
          <nav className="space-y-1">
            {SECTIONS.map(s => {
              const Icon = s.icon
              return (
                <button key={s.id} onClick={() => setSection(s.id as Section)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    section === s.id ? 'bg-pink-50 dark:bg-pink-900/20 text-pink-500' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {s.label}
                </button>
              )
            })}
            <button
              onClick={() => { dispatch(logout()); navigate('/'); toast.success('Logged out') }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 mt-4"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </nav>
        </div>

        {/* Content */}
        <motion.div key={section} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="md:col-span-3">

          {/* ORDERS */}
          {section === 'orders' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                My Orders {orders.length > 0 && <span className="text-sm font-normal text-gray-500 ml-2">({orders.length} orders)</span>}
              </h2>

              {orders.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">No orders yet</h3>
                  <p className="text-gray-500 text-sm mb-6">Start shopping and your orders will appear here</p>
                  <button onClick={() => navigate('/shop')} className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl transition-colors">
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">Order #{order.id}</p>
                          <p className="text-xs text-gray-500 mt-1">Placed on {order.placedAt}</p>
                          <p className="text-xs text-gray-500">via {order.paymentMethod}</p>
                        </div>
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${STATUS_STYLES[order.status] || 'bg-gray-100 text-gray-600'}`}>
                          {STATUS_LABELS[order.status] || order.status}
                        </span>
                      </div>

                      {/* Product images */}
                      <div className="flex gap-2 mb-4 pb-4 border-b border-gray-100 dark:border-gray-800 overflow-x-auto">
                        {order.items.map((item, i) => (
                          <div
                            key={i}
                            className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 cursor-pointer"
                            onClick={() => navigate(`/product/${item.productId}`)}
                            title={item.product.name}
                          >
                            <img
                              src={item.product.emoji}
                              alt={item.product.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = FALLBACK_IMGS[item.product.category] || FALLBACK_IMGS.women
                              }}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Delivery address */}
                      <p className="text-xs text-gray-500 mb-3">
                        Delivering to: <span className="font-medium text-gray-700 dark:text-gray-300">{order.address.firstName} {order.address.lastName}, {order.address.city} - {order.address.pincode}</span>
                      </p>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-500">Order Total</p>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice(order.total)}</p>
                        </div>
                        <div className="flex gap-2">
                          <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800">
                            Track Order
                          </button>
                          {order.status === 'delivered' && (
                            <button onClick={() => toast('Review submitted!')} className="px-4 py-2 bg-pink-50 dark:bg-pink-900/20 text-pink-500 rounded-lg text-xs font-semibold hover:bg-pink-100">
                              Write Review
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* WISHLIST */}
          {section === 'wishlist' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Wishlist ({wishlist.length})</h2>
              {wishlist.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {wishlist.map(p => (
                    <div key={p.id} className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 cursor-pointer hover:shadow-lg transition-all"
                      onClick={() => navigate(`/product/${p.id}`)}>
                      <div className="h-36 bg-gray-50 dark:bg-gray-800 overflow-hidden">
                        <img src={p.emoji} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform"
                          onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK_IMGS[p.category] || FALLBACK_IMGS.women }} />
                      </div>
                      <div className="p-3">
                        <p className="text-xs text-gray-400 uppercase font-semibold mb-1">{p.brand}</p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2">{p.name}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="font-bold text-gray-900 dark:text-white text-sm">{formatPrice(p.price)}</span>
                          <span className="text-xs text-gray-400 line-through">{formatPrice(p.mrp)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-500">No items in wishlist</p>
                  <button onClick={() => navigate('/shop')} className="mt-4 px-6 py-2.5 bg-pink-500 text-white font-semibold rounded-xl text-sm">Browse Products</button>
                </div>
              )}
            </div>
          )}

          {/* ADDRESSES */}
          {section === 'addresses' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Saved Addresses</h2>
              <div className="space-y-4 mb-6">
                {MOCK_ADDRESSES.map(addr => (
                  <div key={addr.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6">
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-xs bg-pink-50 dark:bg-pink-900/20 text-pink-500 px-3 py-1 rounded-full font-semibold uppercase">{addr.type}</span>
                      <div className="flex gap-3">
                        <button onClick={() => toast('Edit address')} className="text-xs text-pink-500 font-semibold hover:underline">Edit</button>
                        <button onClick={() => toast('Address deleted')} className="text-xs text-gray-500 hover:text-red-500">Delete</button>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white">{addr.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{addr.line1}</p>
                    {addr.line2 && <p className="text-sm text-gray-600 dark:text-gray-400">{addr.line2}</p>}
                    <p className="text-sm text-gray-600 dark:text-gray-400">{addr.city}, {addr.state} - {addr.pincode}</p>
                    <p className="text-sm text-gray-500 mt-2">📞 {addr.phone}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => toast('Add new address')} className="w-full border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl py-4 text-gray-500 font-semibold hover:border-pink-500 hover:text-pink-500 transition-colors">
                + Add New Address
              </button>
            </div>
          )}

          {/* SETTINGS */}
          {section === 'settings' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile Settings</h2>
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {[{ label: 'First Name', value: 'Rahul' }, { label: 'Last Name', value: 'Sharma' }, { label: 'Email', value: 'rahul@example.com' }, { label: 'Phone', value: '9876543210' }, { label: 'Date of Birth', value: '15/03/1995' }, { label: 'Gender', value: 'Male' }].map((f, i) => (
                    <div key={i}>
                      <label className="text-xs font-semibold text-gray-500 uppercase block mb-2">{f.label}</label>
                      <input type="text" defaultValue={f.value} className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-pink-500" />
                    </div>
                  ))}
                </div>
                <button onClick={() => toast('Profile updated!')} className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl">Save Changes</button>
              </div>
            </div>
          )}

          {/* PAYMENTS */}
          {section === 'payments' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Payment Methods</h2>
              <div className="space-y-4">
                {[{ icon: '💳', label: 'Axis Bank Visa', desc: 'Ends with •••• 4521', exp: '06/27' }, { icon: '📱', label: 'UPI', desc: 'rahul@ybl', exp: null }].map((card, i) => (
                  <div key={i} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{card.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{card.label}</p>
                        <p className="text-xs text-gray-500">{card.desc}{card.exp && ` · Expires ${card.exp}`}</p>
                      </div>
                    </div>
                    <button onClick={() => toast('Payment method removed')} className="text-xs text-gray-500 hover:text-red-500 font-semibold">Remove</button>
                  </div>
                ))}
              </div>
              <button onClick={() => toast('Add payment method')} className="w-full border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl py-4 text-gray-500 font-semibold hover:border-pink-500 hover:text-pink-500 transition-colors mt-4">
                + Add Payment Method
              </button>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {section === 'notifications' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Notifications</h2>
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 space-y-4">
                {['Order Updates', 'Offers & Deals', 'New Arrivals', 'Wishlist Price Drops'].map((notif, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-pink-500 w-4 h-4 rounded" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{notif}</span>
                  </label>
                ))}
              </div>
              <button onClick={() => toast('Preferences saved!')} className="mt-6 px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl">Save Preferences</button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
