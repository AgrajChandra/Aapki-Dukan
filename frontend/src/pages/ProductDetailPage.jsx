import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Minus, Plus, ArrowLeft } from 'lucide-react'
import { useProducts } from '../contexts/ProductContext.jsx'
import { useCart } from '../contexts/CartContext.jsx'
import { useWishlist } from '../contexts/WishlistContext.jsx'
import Button from '../components/atoms/Button.jsx'
import Card from '../components/atoms/Card.jsx'
import { fetchProduct } from '../api/products.js'

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProductById, reloadProducts } = useProducts()
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const [quantity, setQuantity] = useState(1)
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const load = async () => {
      const fromCtx = getProductById(id)
      if (fromCtx) {
        setProduct(fromCtx)
        return
      }
      try {
        const p = await fetchProduct(id)
        // map backend fields to UI shape
        const mapped = {
          id: p.id,
          name: p.name,
          category: p.category_id,
          price: Number(p.price),
          offerPrice: p.discount_percent ? Math.round(Number(p.price) * (100 - p.discount_percent) / 100) : undefined,
          gstSlab: p.gst_slab,
          stock: p.stock_quantity,
          imageUrl: p.image_url,
          description: p.description,
          oldGstPrice: Number(p.price),
          currentGstPrice: Number(p.price),
        }
        setProduct(mapped)
      } catch {
        setProduct(null)
      }
    }
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  useEffect(() => {
    document.title = product ? product.name : 'Product Not Found'
  }, [product])

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h1 className="text-2xl font-bold text-neutral-800 dark:text-slate-200 mb-4">
          Product Not Found
        </h1>
        <Button onClick={() => navigate('/products')}>
          Back to Products
        </Button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  const handleWishlistToggle = () => {
    toggleWishlist(product.id)
  }

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= Math.min(product.stock ?? 10, 10)) {
      setQuantity(newQuantity)
    }
  }

  const gstImpact = (product.currentGstPrice ?? product.price) < (product.oldGstPrice ?? product.price) ? 'decreased' : 
                   (product.currentGstPrice ?? product.price) > (product.oldGstPrice ?? product.price) ? 'increased' : 'unchanged'

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-neutral-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary-400"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-xl bg-white dark:bg-slate-800">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-neutral-800 dark:text-slate-200 mb-2">
              {product.name}
            </h1>
            <p className="text-neutral-600 dark:text-slate-400 mb-4">{product.category}</p>
            <div className="flex items-center gap-4 mb-4">
              {product.offerPrice ? (
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-primary dark:text-primary-400">
                    ₹{product.offerPrice.toLocaleString()}
                  </span>
                  <span className="text-lg text-neutral-500 line-through">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-2 py-1 rounded text-sm font-medium">
                    {Math.round(((product.price - product.offerPrice) / product.price) * 100)}% OFF
                  </span>
                </div>
              ) : (
                <span className="text-3xl font-bold text-primary dark:text-primary-400">
                  ₹{product.price.toLocaleString()}
                </span>
              )}
            </div>

            {/* GST Impact */}
            <div className="mb-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-neutral-600 dark:text-slate-400">GST Impact:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  gstImpact === 'decreased' 
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                    : gstImpact === 'increased'
                    ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                }`}>
                  {gstImpact === 'decreased' && 'Price Decreased'}
                  {gstImpact === 'increased' && 'Price Increased'}
                  {gstImpact === 'unchanged' && 'No Change'}
                </span>
                <span className="text-xs text-neutral-500 dark:text-slate-400">
                  (₹{(product.oldGstPrice ?? product.price).toLocaleString()} → ₹{(product.currentGstPrice ?? product.price).toLocaleString()})
                </span>
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              {product.stock === 0 ? (
                <p className="text-red-600 dark:text-red-400 font-medium">
                  Currently out of stock
                </p>
              ) : (
                <p className="text-green-600 dark:text-green-400 font-medium">
                  In stock ({product.stock} available)
                </p>
              )}
            </div>
          </div>

          {/* Quantity and Actions */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-neutral-700 dark:text-slate-300">Quantity:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                  className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-slate-600 flex items-center justify-center hover:bg-neutral-300 dark:hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= Math.min(product.stock ?? 10, 10)}
                  className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-slate-600 flex items-center justify-center hover:bg-neutral-300 dark:hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                disabled={(product.stock ?? 0) === 0}
                className="flex-1"
              >
                Add to Cart
              </Button>
              <button
                onClick={handleWishlistToggle}
                className={`p-3 rounded-lg border ${
                  isInWishlist(product.id)
                    ? 'border-red-300 bg-red-50 dark:border-red-700 dark:bg-red-900/20'
                    : 'border-neutral-300 bg-white dark:border-slate-600 dark:bg-slate-800'
                }`}
              >
                <Heart
                  size={20}
                  className={
                    isInWishlist(product.id)
                      ? 'fill-red-500 text-red-500'
                      : 'text-neutral-600 dark:text-slate-400'
                  }
                />
              </button>
            </div>
          </div>

          {/* Product Description */}
          <Card className="p-6 bg-white dark:bg-slate-800">
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-slate-200 mb-3">
              Product Description
            </h3>
            <p className="text-neutral-600 dark:text-slate-400 leading-relaxed">
              {product.description}
            </p>
          </Card>

          {/* Product Specifications */}
          <Card className="p-6 bg-white dark:bg-slate-800">
            <h3 className="text-lg font-semibold text-neutral-800 dark:text-slate-200 mb-3">
              Specifications
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-600 dark:text-slate-400">Category:</span>
                <span className="text-neutral-800 dark:text-slate-200">{product.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600 dark:text-slate-400">GST Slab:</span>
                <span className="text-neutral-800 dark:text-slate-200">{product.gstSlab}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600 dark:text-slate-400">Stock:</span>
                <span className="text-neutral-800 dark:text-slate-200">{product.stock} units</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
