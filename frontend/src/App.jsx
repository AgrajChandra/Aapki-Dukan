import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/organisms/Header.jsx'
import { CartProvider } from './contexts/CartContext.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import { ProductProvider } from './contexts/ProductContext.jsx'
import { WishlistProvider } from './contexts/WishlistContext.jsx'
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx'
import HomePage from './pages/HomePage.jsx'
import ProductListingPage from './pages/ProductListingPage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import CartPage from './pages/CartPage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import RoleSelectionPage from './pages/RoleSelectionPage.jsx'
import CustomerLoginPage from './pages/CustomerLoginPage.jsx'
import AdminLoginPage from './pages/AdminLoginPage.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminProducts from './pages/admin/AdminProducts.jsx'
import AdminOrdersPage from './pages/admin/AdminOrdersPage.jsx'
import AdminNotificationsPage from './pages/admin/AdminNotificationsPage.jsx'
import SignupPage from './pages/SignupPage.jsx'
import CustomerSignUpPage from './pages/customer/SignUpPage.jsx'

const Page = ({ children }) => {
  return (
    <motion.main
      className="container mx-auto px-4 py-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.main>
  )
}

function App() {
  const location = useLocation()
  const RequireAuth = ({ children, allowRoles }) => {
    const { isLoggedIn, role } = useAuth()
    if (!isLoggedIn) return <Navigate to="/" replace />
    if (allowRoles && !allowRoles.includes(role)) {
      return role === 'admin' ? <Navigate to="/admin/dashboard" replace /> : <Navigate to="/home" replace />
    }
    return children
  }
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <div className="min-h-screen relative flex flex-col text-neutral-900 dark:text-slate-200">
                <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-white to-pink-100 backdrop-blur-md dark:from-slate-900 dark:via-slate-900/70 dark:to-slate-800" />
                <Header />
                <AnimatePresence mode="wait">
                  <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<RoleSelectionPage />} />
                    <Route path="/login/customer" element={<CustomerLoginPage />} />
                    <Route path="/login/admin" element={<AdminLoginPage />} />
                    <Route path="/signup" element={<CustomerSignUpPage />} />
                    <Route path="/home" element={<Page><RequireAuth allowRoles={['customer']}><HomePage /></RequireAuth></Page>} />
                    <Route path="/products" element={<Page><ProductListingPage /></Page>} />
                    <Route path="/product/:id" element={<Page><ProductDetailPage /></Page>} />
                    <Route path="/cart" element={<Page><CartPage /></Page>} />
                    <Route path="/wishlist" element={<Page><WishlistPage /></Page>} />
                    <Route path="/profile" element={<Page><RequireAuth allowRoles={['customer','admin']}><ProfilePage /></RequireAuth></Page>} />
                    <Route path="/orders" element={<Page><div>Orders Page - Coming Soon</div></Page>} />
                    <Route path="/notifications" element={<Page><div>Notifications Page - Coming Soon</div></Page>} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/admin" element={<RequireAuth allowRoles={['admin']}><AdminDashboard /></RequireAuth>} />
                    <Route path="/admin/dashboard" element={<RequireAuth allowRoles={['admin']}><AdminDashboard /></RequireAuth>} />
                    <Route path="/admin/products" element={<RequireAuth allowRoles={['admin']}><AdminProducts /></RequireAuth>} />
                    <Route path="/admin/orders" element={<RequireAuth allowRoles={['admin']}><AdminOrdersPage /></RequireAuth>} />
                    <Route path="/admin/notifications" element={<RequireAuth allowRoles={['admin']}><AdminNotificationsPage /></RequireAuth>} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </AnimatePresence>
              </div>
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App


