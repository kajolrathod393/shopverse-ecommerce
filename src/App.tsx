import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from './hooks'
import { selectDarkMode, setDarkMode } from './store/slices/uiSlice'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

const HomePage     = lazy(() => import('./pages/HomePage'))
const PlpPage      = lazy(() => import('./pages/PlpPage'))
const PdpPage      = lazy(() => import('./pages/PdpPage'))
const CartPage     = lazy(() => import('./pages/CartPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'))
const AuthPage     = lazy(() => import('./pages/AuthPage'))
const WishlistPage = lazy(() => import('./pages/WishlistPage'))
const ProfilePage  = lazy(() => import('./pages/ProfilePage'))
const AdminPage    = lazy(() => import('./pages/AdminPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-pink-100 border-t-pink-500 rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  const dispatch = useAppDispatch()
  const darkMode = useAppSelector(selectDarkMode)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"                 element={<HomePage />} />
            <Route path="/shop"             element={<PlpPage />} />
            <Route path="/shop/:category"   element={<PlpPage />} />
            <Route path="/product/:id"      element={<PdpPage />} />
            <Route path="/cart"             element={<CartPage />} />
            <Route path="/checkout"         element={<CheckoutPage />} />
            <Route path="/order-success"    element={<OrderSuccess />} />
            <Route path="/auth"             element={<AuthPage />} />
            <Route path="/wishlist"         element={<WishlistPage />} />
            <Route path="/profile"          element={<ProfilePage />} />
            <Route path="/profile/:section" element={<ProfilePage />} />
            <Route path="/admin"            element={<AdminPage />} />
            <Route path="/admin/:section"   element={<AdminPage />} />
            <Route path="/404"              element={<NotFoundPage />} />
            <Route path="*"                 element={<Navigate to="/404" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}