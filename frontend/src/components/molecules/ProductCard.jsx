import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import Card from '../atoms/Card.jsx'
import Button from '../atoms/Button.jsx'
import { useCart } from '../../contexts/CartContext.jsx'
import { useWishlist } from '../../contexts/WishlistContext.jsx'

export default function ProductCard({ product, onAdded }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const [hovered, setHovered] = useState(false)

  const handleAdd = () => {
    addToCart(product, 1)
    onAdded?.()
  }

  const handleWishlistToggle = (e) => {
    e.stopPropagation()
    toggleWishlist(product.id)
  }

  const handleCardClick = () => {
    window.open(`/product/${product.id}`, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card
        className={`overflow-hidden transition-all bg-white dark:bg-slate-800 cursor-pointer ${hovered ? 'shadow-lg -translate-y-1' : ''}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleCardClick}
      >
        <div className="aspect-[4/3] overflow-hidden relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className={`h-full w-full object-cover transition-transform ${hovered ? 'scale-105' : ''}`}
          />
          <button
            onClick={handleWishlistToggle}
            className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors dark:bg-slate-800/80 dark:hover:bg-slate-800"
            aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart 
              size={16} 
              className={isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-neutral-600 dark:text-slate-400'} 
            />
          </button>
        </div>
        <div className="p-3 space-y-2">
          <h3 className="line-clamp-1 font-medium text-sm text-neutral-800 dark:text-slate-200">{product.name}</h3>
          <p className="text-xs text-neutral-500 dark:text-slate-400">{product.category}</p>
          <div className="flex items-center justify-between pt-1">
            <div className="flex flex-col">
              {product.offerPrice ? (
                <>
                  <span className="text-base font-bold text-primary dark:text-primary-400">₹{product.offerPrice.toLocaleString()}</span>
                  <span className="text-xs text-neutral-500 line-through">₹{product.price.toLocaleString()}</span>
                </>
              ) : (
                <span className="text-base font-bold text-primary dark:text-primary-400">₹{product.price.toLocaleString()}</span>
              )}
            </div>
            <Button onClick={handleAdd} className="text-xs px-2 py-1">Add to Cart</Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}


