import { motion } from 'framer-motion'
import ProductCard from '../molecules/ProductCard.jsx'

export default function ProductGrid({ products, onAdded }) {
  return (
    <motion.div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdded={onAdded} />
      ))}
    </motion.div>
  )
}


