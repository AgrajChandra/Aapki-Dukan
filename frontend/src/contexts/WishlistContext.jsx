import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext.jsx'
import { getWishlist, addWishlist, removeWishlist } from '../api/wishlist.js'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const { token } = useAuth()
  const [wishlist, setWishlist] = useState([])

  useEffect(() => {
    const load = async () => {
      if (!token) return
      try {
        const items = await getWishlist({ token })
        setWishlist(items.map(i => i.product_id || i.product?.id || i.id))
      } catch {}
    }
    load()
  }, [token])

  const addToWishlist = async (productId) => {
    setWishlist(prev => prev.includes(productId) ? prev : [...prev, productId])
    if (token) { try { await addWishlist({ token, product_id: productId }) } catch {} }
  }

  const removeFromWishlist = async (productId) => {
    setWishlist(prev => prev.filter(id => id !== productId))
    if (token) { try { await removeWishlist({ token, product_id: productId }) } catch {} }
  }

  const toggleWishlist = (productId) => {
    if (isInWishlist(productId)) {
      removeFromWishlist(productId)
    } else {
      addToWishlist(productId)
    }
  }

  const isInWishlist = (productId) => wishlist.includes(productId)

  const clearWishlist = () => setWishlist([])

  const value = {
    wishlist,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    clearWishlist,
    wishlistCount: wishlist.length,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
