import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Package, Bell, LogOut, MapPin, Phone, Mail } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext.jsx'
import Button from '../components/atoms/Button.jsx'
import Card from '../components/atoms/Card.jsx'

export default function ProfilePage() {
  const { user, isLoggedIn, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login', { state: { from: { pathname: '/profile' } } })
    }
  }, [isLoggedIn, navigate])

  if (!isLoggedIn) {
    return null
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const mockOrders = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 15999,
      items: ['Wireless Noise‑Cancelling Headphones']
    },
    {
      id: 'ORD-002',
      date: '2024-01-10',
      status: 'Shipped',
      total: 7999,
      items: ['Running Shoes Pro']
    },
    {
      id: 'ORD-003',
      date: '2024-01-05',
      status: 'Processing',
      total: 4799,
      items: ['Portable Bluetooth Speaker']
    }
  ]

  const mockNotifications = [
    {
      id: 1,
      title: 'Order Delivered',
      message: 'Your order ORD-001 has been delivered successfully.',
      time: '2 hours ago',
      read: false
    },
    {
      id: 2,
      title: 'Order Shipped',
      message: 'Your order ORD-002 has been shipped and is on its way.',
      time: '1 day ago',
      read: true
    },
    {
      id: 3,
      title: 'Price Drop Alert',
      message: 'Wireless Headphones price has dropped by ₹1000!',
      time: '3 days ago',
      read: true
    }
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-neutral-800 dark:text-slate-200">My Account</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-4 bg-white dark:bg-slate-800">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors ${
                  activeTab === 'profile'
                    ? 'bg-primary text-white dark:bg-primary-600'
                    : 'text-neutral-700 hover:bg-neutral-100 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <User size={16} />
                Profile
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-primary text-white dark:bg-primary-600'
                    : 'text-neutral-700 hover:bg-neutral-100 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Package size={16} />
                Orders
              </button>
              <button
                onClick={() => setActiveTab('notifications')}
                className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors ${
                  activeTab === 'notifications'
                    ? 'bg-primary text-white dark:bg-primary-600'
                    : 'text-neutral-700 hover:bg-neutral-100 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                <Bell size={16} />
                Notifications
              </button>
            </nav>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <Card className="p-6 bg-white dark:bg-slate-800">
              <h2 className="text-xl font-semibold text-neutral-800 dark:text-slate-200 mb-6">
                Profile Information
              </h2>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                      Full Name
                    </label>
                    <div className="flex items-center gap-2 p-3 bg-neutral-50 dark:bg-slate-700 rounded-md">
                      <User size={16} className="text-neutral-500 dark:text-slate-400" />
                      <span className="text-neutral-800 dark:text-slate-200">{user?.name}</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                      Email
                    </label>
                    <div className="flex items-center gap-2 p-3 bg-neutral-50 dark:bg-slate-700 rounded-md">
                      <Mail size={16} className="text-neutral-500 dark:text-slate-400" />
                      <span className="text-neutral-800 dark:text-slate-200">{user?.email}</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                      Phone
                    </label>
                    <div className="flex items-center gap-2 p-3 bg-neutral-50 dark:bg-slate-700 rounded-md">
                      <Phone size={16} className="text-neutral-500 dark:text-slate-400" />
                      <span className="text-neutral-800 dark:text-slate-200">{user?.phone}</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                      Address
                    </label>
                    <div className="flex items-center gap-2 p-3 bg-neutral-50 dark:bg-slate-700 rounded-md">
                      <MapPin size={16} className="text-neutral-500 dark:text-slate-400" />
                      <span className="text-neutral-800 dark:text-slate-200">{user?.address}</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-neutral-200 dark:border-slate-600">
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="flex items-center gap-2 text-red-600 border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-700 dark:hover:bg-red-900/20"
                  >
                    <LogOut size={16} />
                    Logout
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'orders' && (
            <Card className="p-6 bg-white dark:bg-slate-800">
              <h2 className="text-xl font-semibold text-neutral-800 dark:text-slate-200 mb-6">
                Order History
              </h2>
              
              <div className="space-y-4">
                {mockOrders.map((order) => (
                  <div key={order.id} className="border border-neutral-200 dark:border-slate-600 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-neutral-800 dark:text-slate-200">
                        Order #{order.id}
                      </h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        order.status === 'Delivered' 
                          ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                          : order.status === 'Shipped'
                          ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                          : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-slate-400 mb-2">
                      Placed on {new Date(order.date).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-slate-400 mb-2">
                      Items: {order.items.join(', ')}
                    </p>
                    <p className="font-semibold text-neutral-800 dark:text-slate-200">
                      Total: ₹{order.total.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card className="p-6 bg-white dark:bg-slate-800">
              <h2 className="text-xl font-semibold text-neutral-800 dark:text-slate-200 mb-6">
                Notifications
              </h2>
              
              <div className="space-y-4">
                {mockNotifications.map((notification) => (
                  <div key={notification.id} className={`border rounded-lg p-4 ${
                    notification.read 
                      ? 'border-neutral-200 dark:border-slate-600 bg-neutral-50 dark:bg-slate-700' 
                      : 'border-primary dark:border-primary-600 bg-primary/5 dark:bg-primary-900/10'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-neutral-800 dark:text-slate-200">
                          {notification.title}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-slate-400 mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-slate-500 mt-2">
                          {notification.time}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-primary rounded-full mt-1"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
