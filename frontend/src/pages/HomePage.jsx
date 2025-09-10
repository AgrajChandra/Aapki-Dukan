import { useNavigate } from 'react-router-dom'
import ProductGrid from '../components/organisms/ProductGrid.jsx'
import HomepageCarousel from '../components/organisms/HomepageCarousel.jsx'
import { useProducts } from '../contexts/ProductContext.jsx'
import { motion } from 'framer-motion'
import { useCart } from '../contexts/CartContext.jsx'

export default function HomePage() {
  const { itemCount } = useCart()
  const { products } = useProducts()
  const navigate = useNavigate()

  const handleGstFilter = (gstSlab) => {
    navigate(`/products?gst_slab=${gstSlab}`)
  }

  return (
    <div className="space-y-12">
      <HomepageCarousel />

      {/* GST Offers Section */}
      <section className="rounded-2xl bg-gradient-to-r from-green-50 to-blue-50 p-8 dark:from-green-900/20 dark:to-blue-900/20">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-slate-200 mb-4">
            Best Offers on GST-Slashed Items!
          </h2>
          <p className="text-neutral-600 dark:text-slate-400 mb-6">
            Shop from our curated collection of products with reduced GST rates and save more!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => handleGstFilter(0)}
              className="p-4 rounded-lg bg-white border border-green-200 hover:border-green-300 transition-colors dark:bg-slate-800 dark:border-green-700 dark:hover:border-green-600"
            >
              <div className="text-green-600 dark:text-green-400 font-semibold">Essential Items</div>
              <div className="text-2xl font-bold text-green-700 dark:text-green-300">0% GST</div>
              <div className="text-sm text-neutral-600 dark:text-slate-400">Milk, Food items</div>
            </button>
            <button
              onClick={() => handleGstFilter(5)}
              className="p-4 rounded-lg bg-white border border-blue-200 hover:border-blue-300 transition-colors dark:bg-slate-800 dark:border-blue-700 dark:hover:border-blue-600"
            >
              <div className="text-blue-600 dark:text-blue-400 font-semibold">Daily Essentials</div>
              <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">5% GST</div>
              <div className="text-sm text-neutral-600 dark:text-slate-400">Soap, Toys, Fashion</div>
            </button>
            <button
              onClick={() => handleGstFilter(18)}
              className="p-4 rounded-lg bg-white border border-purple-200 hover:border-purple-300 transition-colors dark:bg-slate-800 dark:border-purple-700 dark:hover:border-purple-600"
            >
              <div className="text-purple-600 dark:text-purple-400 font-semibold">Electronics & Auto</div>
              <div className="text-2xl font-bold text-purple-700 dark:text-purple-300">18% GST</div>
              <div className="text-sm text-neutral-600 dark:text-slate-400">TV, AC, Cars</div>
            </button>
          </div>
        </motion.div>
      </section>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-slate-200">Featured Products</h2>
          <span className="text-sm text-neutral-500 dark:text-slate-400">Cart items: {itemCount}</span>
        </div>
        <ProductGrid products={products.slice(0, 8)} />
      </section>
    </div>
  )
}


