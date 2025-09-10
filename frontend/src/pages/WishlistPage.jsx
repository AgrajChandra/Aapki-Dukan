import { motion } from 'framer-motion'
import { Heart, Trash2 } from 'lucide-react'
import { useWishlist } from '../contexts/WishlistContext.jsx'
import { useProducts } from '../contexts/ProductContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import Button from '../components/atoms/Button.jsx'
import Card from '../components/atoms/Card.jsx'

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { getProductById } = useProducts()
  const { addToCart } = useCart()

  const wishlistProducts = wishlist.map(id => getProductById(id)).filter(Boolean)

  const handleAddToCart = (product) => {
    addToCart(product, 1)
    removeFromWishlist(product.id)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-800 dark:text-slate-200">
          My Wishlist ({wishlistProducts.length})
        </h1>
      </div>

      {wishlistProducts.length === 0 ? (
        <Card className="p-12 text-center bg-white dark:bg-slate-800">
          <Heart size={48} className="mx-auto text-neutral-400 dark:text-slate-500 mb-4" />
          <h2 className="text-xl font-semibold text-neutral-800 dark:text-slate-200 mb-2">
            Your wishlist is empty
          </h2>
          <p className="text-neutral-600 dark:text-slate-400 mb-6">
            Save items you love by clicking the heart icon on any product
          </p>
          <Button onClick={() => window.location.href = '/products'}>
            Browse Products
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="overflow-hidden bg-white dark:bg-slate-800">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors dark:bg-slate-800/80 dark:hover:bg-slate-800"
                    aria-label="Remove from wishlist"
                  >
                    <Heart 
                      size={16} 
                      className="fill-red-500 text-red-500" 
                    />
                  </button>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="line-clamp-1 font-semibold text-neutral-800 dark:text-slate-200">
                    {product.name}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-slate-400">
                    {product.category}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-col">
                      {product.offerPrice ? (
                        <>
                          <span className="text-lg font-bold text-primary dark:text-primary-400">
                            ₹{product.offerPrice.toLocaleString()}
                          </span>
                          <span className="text-sm text-neutral-500 line-through">
                            ₹{product.price.toLocaleString()}
                          </span>
                        </>
                      ) : (
                        <span className="text-lg font-bold text-primary dark:text-primary-400">
                          ₹{product.price.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <Button 
                      onClick={() => handleAddToCart(product)}
                      className="text-xs px-3 py-1"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
