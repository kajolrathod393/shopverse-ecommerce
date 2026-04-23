import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'
import { BarChart3, Package, Users, TrendingUp, ShoppingCart, DollarSign } from 'lucide-react'
import toast from 'react-hot-toast'

type Section = 'dashboard' | 'products' | 'orders' | 'users' | 'analytics'

const SECTIONS = [
  { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

function KpiCard({ icon, label, value, change, isUp }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-lg">
          {icon}
        </div>
      </div>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      {change && (
        <p className={`text-xs font-semibold mt-2 ${isUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
          {isUp ? '↑' : '↓'} {change} vs last month
        </p>
      )}
    </motion.div>
  )
}

export default function AdminPage() {
  const { section: paramSection } = useParams<{ section?: string }>()
  const [section, setSection] = useState<Section>((paramSection as Section) || 'dashboard')

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <button onClick={() => toast('📊 Report exported as PDF')} className="px-6 py-3 bg-brand-500 hover:bg-brand-700 text-white rounded-xl font-semibold transition-colors">
            Export Report
          </button>
        </div>

        {/* Layout */}
        <div className="grid md:grid-cols-5 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sticky top-20">
              <nav className="space-y-2">
                {SECTIONS.map(s => {
                  const Icon = s.icon
                  return (
                    <button
                      key={s.id}
                      onClick={() => setSection(s.id as Section)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        section === s.id
                          ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-500'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {s.label}
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-4">
            {section === 'dashboard' && (
              <div>
                {/* KPIs */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <KpiCard icon="💰" label="Total Revenue" value="₹2.4Cr" change="18.2%" isUp />
                  <KpiCard icon="📦" label="Total Orders" value="12,847" change="12.5%" isUp />
                  <KpiCard icon="👥" label="Active Users" value="8,392" change="8.9%" isUp />
                  <KpiCard icon="📈" label="Avg Order Value" value="₹1,847" change="2.1%" isUp={false} />
                </div>

                {/* Charts */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
                  >
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Monthly Revenue (₹ Lakhs)</h3>
                    <div className="flex items-end gap-2 h-40">
                      {[28, 35, 32, 48, 52, 61, 58, 72, 65, 80, 88, 95].map((v, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center">
                          <div className="w-full bg-brand-500 rounded-t" style={{ height: `${(v / 95) * 140}px` }} />
                          <p className="text-[10px] text-gray-500 mt-2">
                            {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
                  >
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Sales by Category</h3>
                    <div className="space-y-3">
                      {[
                        { cat: 'Women', pct: 38, color: 'bg-pink-500' },
                        { cat: 'Men', pct: 28, color: 'bg-blue-500' },
                        { cat: 'Footwear', pct: 18, color: 'bg-purple-500' },
                        { cat: 'Kids', pct: 9, color: 'bg-yellow-500' },
                        { cat: 'Beauty', pct: 7, color: 'bg-rose-500' },
                      ].map((c, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600 dark:text-gray-400">{c.cat}</span>
                            <span className="font-bold text-gray-900 dark:text-white">{c.pct}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div className={`${c.color} h-2 rounded-full`} style={{ width: `${c.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Recent Orders */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Orders</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="text-left py-3 font-semibold text-gray-700 dark:text-gray-300">Order ID</th>
                          <th className="text-left py-3 font-semibold text-gray-700 dark:text-gray-300">Customer</th>
                          <th className="text-left py-3 font-semibold text-gray-700 dark:text-gray-300">Amount</th>
                          <th className="text-left py-3 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                          <th className="text-left py-3 font-semibold text-gray-700 dark:text-gray-300">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { id: 'SV001', cust: 'Priya M.', amt: '₹4,520', status: 'Delivered', date: 'Today' },
                          { id: 'SV002', cust: 'Arun K.', amt: '₹1,899', status: 'Shipped', date: 'Yesterday' },
                          { id: 'SV003', cust: 'Sneha R.', amt: '₹8,750', status: 'Processing', date: '2 days ago' },
                        ].map((o, i) => (
                          <tr key={i} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                            <td className="py-3 font-semibold">{o.id}</td>
                            <td className="py-3">{o.cust}</td>
                            <td className="py-3 font-bold">{o.amt}</td>
                            <td className="py-3"><span className={`text-xs font-bold px-2 py-1 rounded ${o.status === 'Delivered' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : o.status === 'Shipped' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'}`}>{o.status}</span></td>
                            <td className="py-3 text-gray-500">{o.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              </div>
            )}

            {section === 'products' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-gray-900 dark:text-white">Product Management</h2>
                  <button onClick={() => toast('➕ Add product dialog')} className="px-4 py-2 bg-brand-500 hover:bg-brand-700 text-white rounded-lg text-sm font-semibold transition-colors">
                    + Add Product
                  </button>
                </div>
                <p className="text-gray-500 text-sm">Product inventory and catalog management tools would go here.</p>
              </motion.div>
            )}

            {section === 'orders' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Order Management</h2>
                <p className="text-gray-500 text-sm">Order fulfillment, tracking, and management interface would go here.</p>
              </motion.div>
            )}

            {section === 'users' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <h2 className="font-semibold text-gray-900 dark:text-white mb-4">User Management</h2>
                <p className="text-gray-500 text-sm">User administration, roles, and activity management would go here.</p>
              </motion.div>
            )}

            {section === 'analytics' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Advanced Analytics</h2>
                <p className="text-gray-500 text-sm">Detailed analytics, reports, and data visualization would go here.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
