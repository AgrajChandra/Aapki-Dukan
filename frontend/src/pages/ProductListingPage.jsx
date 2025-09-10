import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/organisms/ProductGrid.jsx'
import { useProducts } from '../contexts/ProductContext.jsx'
import { useDebounce } from '../hooks/useDebounce.js'
import Input from '../components/atoms/Input.jsx'

function SkeletonCard() {
  return <div className="h-72 animate-pulse rounded-xl bg-neutral-200 dark:bg-slate-700" />
}

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { products, searchProducts, getProductsByCategory, getProductsByGstSlab } = useProducts()
  
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [gstSlab, setGstSlab] = useState('All')
  const [gstImpact, setGstImpact] = useState('All')
  const [sortByName, setSortByName] = useState('A-Z')
  const [loading, setLoading] = useState(false)
  
  const debouncedQuery = useDebounce(query, 300)

  // Get URL parameters
  const urlCategory = searchParams.get('category')
  const urlSearch = searchParams.get('search')
  const urlGstSlab = searchParams.get('gst_slab')

  // Update local state from URL parameters
  useEffect(() => {
    if (urlCategory) {
      setCategory(urlCategory)
    }
    if (urlSearch) {
      setQuery(urlSearch)
    }
    if (urlGstSlab) {
      setGstSlab(urlGstSlab)
    }
  }, [urlCategory, urlSearch, urlGstSlab])

  const filtered = useMemo(() => {
    let result = products

    // Filter by category
    if (category !== 'All') {
      result = getProductsByCategory(category)
    }

    // Filter by GST slab
    if (gstSlab !== 'All') {
      const gstSlabNum = parseInt(gstSlab)
      result = result.filter(p => p.gstSlab === gstSlabNum)
    }

    // Filter by GST impact
    if (gstImpact !== 'All') {
      result = result.filter(p => {
        if (gstImpact === 'Price Decreased') {
          return p.currentGstPrice < p.oldGstPrice
        } else if (gstImpact === 'Price Increased') {
          return p.currentGstPrice > p.oldGstPrice
        }
        return true
      })
    }

    // Filter by search query
    if (debouncedQuery.trim()) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
    }

    // Sort by name
    result = [...result].sort((a, b) => {
      if (sortByName === 'A-Z') {
        return a.name.localeCompare(b.name)
      } else {
        return b.name.localeCompare(a.name)
      }
    })

    return result
  }, [products, category, gstSlab, gstImpact, debouncedQuery, sortByName, getProductsByCategory])

  const categories = ['All', 'Electronics', 'Wearables', 'Home', 'Accessories', 'Outdoors', 'Fashion', 'Travel', 'Kitchen', 'Personal Care', 'Toys', 'Food & Beverages', 'Automotive']
  const gstSlabs = [
    { value: 'All', label: 'All GST Slabs' },
    { value: '0', label: '0% GST (Essential Items)' },
    { value: '5', label: '5% GST (Daily Essentials)' },
    { value: '18', label: '18% GST (Electronics & Auto)' }
  ]

  const gstImpacts = [
    { value: 'All', label: 'All GST Impact' },
    { value: 'Price Decreased', label: 'Price Decreased' },
    { value: 'Price Increased', label: 'Price Increased' }
  ]

  const sortOptions = [
    { value: 'A-Z', label: 'A-Z' },
    { value: 'Z-A', label: 'Z-A' }
  ]

  return (
    <div className="grid gap-8 md:grid-cols-[16rem,1fr]">
      <aside className="space-y-4 rounded-xl border bg-white p-4 dark:bg-slate-800 dark:border-slate-700">
        <h3 className="font-semibold text-neutral-800 dark:text-slate-200">Filters</h3>
        <div className="space-y-2">
          <label className="text-sm text-neutral-700 dark:text-slate-300">Search</label>
          <Input 
            value={query} 
            onChange={e => setQuery(e.target.value)} 
            placeholder="Search products" 
            className="dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-neutral-700 dark:text-slate-300">Category</label>
          <select 
            value={category} 
            onChange={e => setCategory(e.target.value)} 
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
          >
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm text-neutral-700 dark:text-slate-300">GST Slab</label>
          <select 
            value={gstSlab} 
            onChange={e => setGstSlab(e.target.value)} 
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
          >
            {gstSlabs.map(slab => <option key={slab.value} value={slab.value}>{slab.label}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm text-neutral-700 dark:text-slate-300">GST Impact</label>
          <select 
            value={gstImpact} 
            onChange={e => setGstImpact(e.target.value)} 
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
          >
            {gstImpacts.map(impact => <option key={impact.value} value={impact.value}>{impact.label}</option>)}
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm text-neutral-700 dark:text-slate-300">Sort by Name</label>
          <select 
            value={sortByName} 
            onChange={e => setSortByName(e.target.value)} 
            className="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
          >
            {sortOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </div>
      </aside>

      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-slate-200">
            {category !== 'All' ? `${category} Products` : 'All Products'}
            {gstSlab !== 'All' && ` (${gstSlab}% GST)`}
            {debouncedQuery && ` - "${debouncedQuery}"`}
          </h2>
          <select className="rounded-md border border-neutral-300 px-3 py-2 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200">
            <option>Sort: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <ProductGrid products={filtered} />
        )}
      </section>
    </div>
  )
}


