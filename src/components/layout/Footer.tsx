import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'

const FOOTER_LINKS = {
  Shop: [
    { label: 'Men',         path: '/shop/men' },
    { label: 'Women',       path: '/shop/women' },
    { label: 'Kids',        path: '/shop/kids' },
    { label: 'Beauty',      path: '/shop/beauty' },
    { label: 'Footwear',    path: '/shop/footwear' },
    { label: 'Sale',        path: '/shop/sale' },
  ],
  Help: [
    { label: 'Customer Care',     onClick: () => toast('📞 1800-123-4567') },
    { label: 'Track Order',       path: '/profile/orders' },
    { label: 'Returns & Refunds', onClick: () => toast('30-day hassle-free returns') },
    { label: 'FAQs',              onClick: () => toast('FAQ coming soon!') },
    { label: 'Shipping Info',     onClick: () => toast('Free delivery above ₹499') },
    { label: 'Size Guide',        onClick: () => toast('XS:32 S:34 M:36 L:38 XL:40 XXL:42') },
  ],
  Company: [
    { label: 'About Us',      onClick: () => toast('About ShopVerse') },
    { label: 'Careers',       onClick: () => toast('We are hiring!') },
    { label: 'Press',         onClick: () => toast('Press & Media') },
    { label: 'Sell With Us',  onClick: () => toast('Become a seller') },
    { label: 'Privacy Policy',onClick: () => toast('Privacy Policy') },
    { label: 'Terms of Use',  onClick: () => toast('Terms of Use') },
  ],
}

const SOCIAL = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    name: 'Twitter / X',
    url: 'https://www.x.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 mt-auto">
      <div className="max-w-[1400px] mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-bold text-pink-500 mb-3" style={{ fontFamily: 'Georgia, serif' }}>ShopVerse</div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              India's most-loved premium fashion destination. From everyday essentials to high-street style — all in one place.
            </p>

            {/* Social icons — open real social sites in new tab */}
            <div className="flex gap-3 mb-8">
              {SOCIAL.map(s => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.name}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-pink-500 flex items-center justify-center text-white transition-colors duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> support@shopverse.in</div>
              <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> 1800-123-4567 (9am–9pm)</div>
              <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Mumbai, Maharashtra, India</div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">{heading}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link: any) => (
                  <li key={link.label}>
                    {link.onClick ? (
                      <button onClick={link.onClick} className="text-sm hover:text-white transition-colors text-left">
                        {link.label}
                      </button>
                    ) : (
                      <Link to={link.path} className="text-sm hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
            <div>
              <h3 className="text-white font-semibold text-lg mb-1">Stay in the loop</h3>
              <p className="text-sm">Get exclusive deals delivered to your inbox.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 transition-colors"
              />
              <button
                onClick={() => toast.success('Subscribed! Check your inbox.')}
                className="px-5 py-2.5 bg-pink-500 hover:bg-pink-600 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">© {new Date().getFullYear()} ShopVerse Fashion Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-3 text-xl" title="Payment methods accepted">
            <span>💳</span><span>🏦</span><span>📱</span><span>💵</span><span>🔒</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
