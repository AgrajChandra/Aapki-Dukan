import { createContext, useContext, useEffect, useState } from 'react'
import { fetchProducts, createProduct as createProductApi, updateProductApi, deleteProductApi } from '../api/products.js'
import { useAuth } from './AuthContext.jsx'

const ProductContext = createContext()

export function ProductProvider({ children }) {
  const { token } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const list = await fetchProducts()
      const mapped = list.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category_id,
        price: Number(p.price),
        offerPrice: p.discount_percent ? Math.round(Number(p.price) * (100 - p.discount_percent) / 100) : undefined,
        gstSlab: p.gst_slab,
        stock: Number(p.stock_quantity ?? 0),
        imageUrl: p.image_url,
        description: p.description,
      }))
      setProducts(mapped)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const addProduct = async (newProduct) => {
    const payload = {
      name: newProduct.name,
      description: newProduct.description || '',
      price: newProduct.price,
      discount_percent: newProduct.discount_percent ?? 0,
      stock_quantity: newProduct.stock ?? 0,
      image_url: newProduct.imageUrl || '',
      category_id: newProduct.category_id ?? newProduct.categoryId ?? 1,
      gst_slab: newProduct.gstSlab ?? 0,
    }
    const created = await createProductApi({ token, product: payload })
    await load()
    return created
  }

  const updateProduct = async (id, updates) => {
    const payload = {}
    if (updates.name !== undefined) payload.name = updates.name
    if (updates.description !== undefined) payload.description = updates.description
    if (updates.price !== undefined) payload.price = updates.price
    if (updates.discount_percent !== undefined) payload.discount_percent = updates.discount_percent
    if (updates.stock !== undefined) payload.stock_quantity = updates.stock
    if (updates.imageUrl !== undefined) payload.image_url = updates.imageUrl
    if (updates.category_id !== undefined) payload.category_id = updates.category_id
    if (updates.gstSlab !== undefined) payload.gst_slab = updates.gstSlab
    await updateProductApi({ token, productId: id, updates: payload })
    await load()
  }

  const deleteProduct = async (id) => {
    await deleteProductApi({ token, productId: id })
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  const getProductById = (id) => products.find(product => product.id === id)

  const getProductsByCategory = (category) => products.filter(product => product.category === category)

  const getProductsByGstSlab = (gstSlab) => products.filter(product => product.gstSlab === gstSlab)

  const searchProducts = (query) => {
    const searchTerm = query.toLowerCase()
    return products.filter(product => 
      (product.name || '').toLowerCase().includes(searchTerm) ||
      (product.description || '').toLowerCase().includes(searchTerm)
    )
  }

  const value = {
    products,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    getProductsByCategory,
    getProductsByGstSlab,
    searchProducts,
    reloadProducts: load,
  }

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export const useProducts = () => {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return context
}
