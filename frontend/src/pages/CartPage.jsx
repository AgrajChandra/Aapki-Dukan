import { useState } from 'react'
import { motion } from 'framer-motion'
import { Minus, Plus, Trash2, Heart, MapPin } from 'lucide-react'
import { useCart } from '../contexts/CartContext.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import Button from '../components/atoms/Button.jsx'
import Card from '../components/atoms/Card.jsx'

export default function CartPage() {
  const { items, savedForLater, total, removeFromCart, updateQuantity, saveForLater, moveToCart, removeFromSaved } = useCart()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('cart')

  const isOutOfStock = items.some(item => item.stock === 0)
  const canPlaceOrder = items.length > 0 && !isOutOfStock

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(item.id)
    } else if (newQuantity <= item.stock && newQuantity <= 10) {
      updateQuantity(item.id, newQuantity)
    }
  }

  const calculateDiscount = () => {
    return items.reduce((sum, item) => {
      if (item.offerPrice) {
        return sum + (item.price - item.offerPrice) * item.quantity
      }
      return sum
    }, 0)
  }

  const discount = calculateDiscount()
  const finalTotal = total - discount

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-800 dark:text-slate-200">Shopping Cart</h1>
        <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-slate-400">
          <MapPin size={16} />
          <span>Deliver to: {user?.address || '123 Main St, Mumbai, Maharashtra 400001'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex border-b border-neutral-200 dark:border-slate-600">
            <button
              onClick={() => setActiveTab('cart')}
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === 'cart'
                  ? 'text-primary border-b-2 border-primary dark:text-primary-400'
                  : 'text-neutral-600 dark:text-slate-400'
              }`}
            >
              Cart ({items.length})
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-2 text-sm font-medium ${
                activeTab === 'saved'
                  ? 'text-primary border-b-2 border-primary dark:text-primary-400'
                  : 'text-neutral-600 dark:text-slate-400'
              }`}
            >
              Saved for Later ({savedForLater.length})
            </button>
          </div>

          {activeTab === 'cart' && (
            <div className="space-y-4">
              {items.length === 0 ? (
                <Card className="p-8 text-center bg-white dark:bg-slate-800">
                  <p className="text-neutral-500 dark:text-slate-400">Your cart is empty</p>
                </Card>
              ) : (
                items.map((item) => (
                  <Card key={item.id} className="p-4 bg-white dark:bg-slate-800">
                    <div className="flex gap-4">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-neutral-800 dark:text-slate-200">{item.name}</h3>
                        <p className="text-sm text-neutral-500 dark:text-slate-400">{item.category}</p>
                        
                        {item.stock === 0 ? (
                          <p className="text-red-600 dark:text-red-400 text-sm font-medium mt-1">
                            Currently out of stock for your location
                          </p>
                        ) : (
                          <p className="text-green-600 dark:text-green-400 text-sm mt-1">
                            In stock ({item.stock} available)
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleQuantityChange(item, item.quantity - 1)}
                              className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-slate-600 flex items-center justify-center hover:bg-neutral-300 dark:hover:bg-slate-500"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => handleQuantityChange(item, item.quantity + 1)}
                              disabled={item.quantity >= item.stock || item.quantity >= 10}
                              className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-slate-600 flex items-center justify-center hover:bg-neutral-300 dark:hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => saveForLater(item.id)}
                              className="flex items-center gap-1 text-sm text-neutral-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-400"
                            >
                              <Heart size={14} />
                              Save for later
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="flex items-center gap-1 text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                            >
                              <Trash2 size={14} />
                              Remove
                            </button>
                          </div>
                        </div>

                        <div className="mt-2">
                          {item.offerPrice ? (
                            <div className="flex items-center gap-2">
                              <span className="text-lg font-bold text-primary dark:text-primary-400">
                                ₹{item.offerPrice.toLocaleString()}
                              </span>
                              <span className="text-sm text-neutral-500 line-through">
                                ₹{item.price.toLocaleString()}
                              </span>
                            </div>
                          ) : (
                            <span className="text-lg font-bold text-primary dark:text-primary-400">
                              ₹{item.price.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="space-y-4">
              {savedForLater.length === 0 ? (
                <Card className="p-8 text-center bg-white dark:bg-slate-800">
                  <p className="text-neutral-500 dark:text-slate-400">No items saved for later</p>
                </Card>
              ) : (
                savedForLater.map((item) => (
                  <Card key={item.id} className="p-4 bg-white dark:bg-slate-800">
                    <div className="flex gap-4">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-neutral-800 dark:text-slate-200">{item.name}</h3>
                        <p className="text-sm text-neutral-500 dark:text-slate-400">{item.category}</p>
                        
                        <div className="flex items-center justify-between mt-3">
                          <div>
                            {item.offerPrice ? (
                              <div className="flex items-center gap-2">
                                <span className="text-lg font-bold text-primary dark:text-primary-400">
                                  ₹{item.offerPrice.toLocaleString()}
                                </span>
                                <span className="text-sm text-neutral-500 line-through">
                                  ₹{item.price.toLocaleString()}
                                </span>
                              </div>
                            ) : (
                              <span className="text-lg font-bold text-primary dark:text-primary-400">
                                ₹{item.price.toLocaleString()}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <Button
                              onClick={() => moveToCart(item.id)}
                              variant="outline"
                              className="text-sm"
                            >
                              Move to Cart
                            </Button>
                            <button
                              onClick={() => removeFromSaved(item.id)}
                              className="flex items-center gap-1 text-sm text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                            >
                              <Trash2 size={14} />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 bg-white dark:bg-slate-800 sticky top-4">
            <h2 className="text-lg font-semibold text-neutral-800 dark:text-slate-200 mb-4">
              Price Details
            </h2>
            
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600 dark:text-slate-400">Price ({items.length} items)</span>
                <span className="text-neutral-800 dark:text-slate-200">₹{total.toLocaleString()}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600 dark:text-green-400">Discount</span>
                  <span className="text-green-600 dark:text-green-400">-₹{discount.toLocaleString()}</span>
                </div>
              )}
              
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600 dark:text-slate-400">Delivery Charges</span>
                <span className="text-green-600 dark:text-green-400">FREE</span>
              </div>
              
              <div className="border-t border-neutral-200 dark:border-slate-600 pt-3">
                <div className="flex justify-between font-semibold">
                  <span className="text-neutral-800 dark:text-slate-200">Total Amount</span>
                  <span className="text-neutral-800 dark:text-slate-200">₹{finalTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <Button
              className="w-full mt-6"
              disabled={!canPlaceOrder}
            >
              {isOutOfStock ? 'Some items out of stock' : 'Place Order'}
            </Button>

            {items.length > 0 && (
              <p className="text-xs text-neutral-500 dark:text-slate-400 mt-2 text-center">
                You will save ₹{discount.toLocaleString()} on this order
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
