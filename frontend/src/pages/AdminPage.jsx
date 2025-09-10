import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../components/atoms/Button.jsx'
import Input from '../components/atoms/Input.jsx'
import Card from '../components/atoms/Card.jsx'
import { useProducts } from '../contexts/ProductContext.jsx'

export default function AdminPage() {
  const { products, addProduct } = useProducts()
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    offerPrice: '',
    gstSlab: '',
    imageUrl: '',
    description: ''
  })

  const categories = [
    'Electronics', 'Wearables', 'Home', 'Accessories', 
    'Outdoors', 'Fashion', 'Travel', 'Kitchen', 'Personal Care', 
    'Toys', 'Food & Beverages', 'Automotive'
  ]

  const gstSlabs = [
    { value: 0, label: '0% GST (Essential Items)' },
    { value: 5, label: '5% GST (Daily Essentials)' },
    { value: 18, label: '18% GST (Electronics & Auto)' }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newProduct = {
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      offerPrice: formData.offerPrice ? parseFloat(formData.offerPrice) : null,
      gstSlab: parseInt(formData.gstSlab),
      imageUrl: formData.imageUrl,
      description: formData.description
    }

    addProduct(newProduct)
    
    // Reset form
    setFormData({
      name: '',
      category: '',
      price: '',
      offerPrice: '',
      gstSlab: '',
      imageUrl: '',
      description: ''
    })

    alert('Product added successfully!')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-neutral-800 dark:text-slate-200">Admin Panel</h1>
        <p className="text-neutral-600 dark:text-slate-400 mt-2">Manage your product inventory</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add Product Form */}
        <Card className="p-6 bg-white dark:bg-slate-800">
          <h2 className="text-xl font-semibold mb-4 text-neutral-800 dark:text-slate-200">Add New Product</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                Product Name
              </label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter product name"
                required
                className="dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
              >
                <option value="">Select category</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                  Price (₹)
                </label>
                <Input
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="0"
                  required
                  className="dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                  Offer Price (₹)
                </label>
                <Input
                  name="offerPrice"
                  type="number"
                  value={formData.offerPrice}
                  onChange={handleInputChange}
                  placeholder="Optional"
                  className="dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                GST Slab
              </label>
              <select
                name="gstSlab"
                value={formData.gstSlab}
                onChange={handleInputChange}
                required
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
              >
                <option value="">Select GST slab</option>
                {gstSlabs.map(slab => (
                  <option key={slab.value} value={slab.value}>{slab.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                Image URL
              </label>
              <Input
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
                required
                className="dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-slate-300 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter product description"
                required
                rows={3}
                className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
              />
            </div>

            <Button type="submit" className="w-full">
              Add Product
            </Button>
          </form>
        </Card>

        {/* Product Stats */}
        <Card className="p-6 bg-white dark:bg-slate-800">
          <h2 className="text-xl font-semibold mb-4 text-neutral-800 dark:text-slate-200">Product Statistics</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-neutral-50 dark:bg-slate-700 rounded-lg">
              <span className="text-neutral-700 dark:text-slate-300">Total Products</span>
              <span className="font-semibold text-neutral-800 dark:text-slate-200">{products.length}</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-neutral-50 dark:bg-slate-700 rounded-lg">
              <span className="text-neutral-700 dark:text-slate-300">Categories</span>
              <span className="font-semibold text-neutral-800 dark:text-slate-200">{categories.length}</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium text-neutral-800 dark:text-slate-200">Products by GST Slab</h3>
              {gstSlabs.map(slab => {
                const count = products.filter(p => p.gstSlab === slab.value).length
                return (
                  <div key={slab.value} className="flex justify-between items-center text-sm">
                    <span className="text-neutral-600 dark:text-slate-400">{slab.label}</span>
                    <span className="font-medium text-neutral-800 dark:text-slate-200">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Products */}
      <Card className="p-6 bg-white dark:bg-slate-800">
        <h2 className="text-xl font-semibold mb-4 text-neutral-800 dark:text-slate-200">Recent Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.slice(-6).map(product => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 border border-neutral-200 dark:border-slate-600 rounded-lg"
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-32 object-cover rounded-md mb-2"
              />
              <h3 className="font-medium text-neutral-800 dark:text-slate-200 line-clamp-1">{product.name}</h3>
              <p className="text-sm text-neutral-600 dark:text-slate-400">{product.category}</p>
              <p className="text-sm font-semibold text-primary dark:text-primary-400">
                ₹{product.offerPrice ? product.offerPrice.toLocaleString() : product.price.toLocaleString()}
              </p>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  )
}
