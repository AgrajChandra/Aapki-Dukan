import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Input from '../atoms/Input.jsx'
import ThemeToggle from '../atoms/ThemeToggle.jsx'
import CartPopover from '../molecules/CartPopover.jsx'
import WishlistPopover from '../molecules/WishlistPopover.jsx'
import ProfileDropdown from '../molecules/ProfileDropdown.jsx'
import { useDebounce } from '../../hooks/useDebounce.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const debouncedSearchQuery = useDebounce(searchQuery, 300)

  const categories = [
    'Electronics', 'Wearables', 'Home', 'Accessories', 
    'Outdoors', 'Fashion', 'Travel', 'Kitchen', 'Personal Care', 
    'Toys', 'Food & Beverages', 'Automotive'
  ]

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`)
    setOpen(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (debouncedSearchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(debouncedSearchQuery)}`)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur dark:bg-slate-900/80 dark:border-slate-700">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/home" className="text-xl font-extrabold text-primary dark:text-primary-400">Aapki Dukan</Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/home" className={({isActive}) => isActive ? 'text-primary font-semibold dark:text-primary-400' : 'text-neutral-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary-400'}>Home</NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? 'text-primary font-semibold dark:text-primary-400' : 'text-neutral-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary-400'}>Products</NavLink>
          {/* Admin link removed as access is via /login/admin */}
          <div className="relative group">
            <button className="text-neutral-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary-400">Categories</button>
            <div className="absolute top-full left-0 mt-2 w-48 rounded-lg border border-neutral-300 bg-white shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 dark:border-slate-600 dark:bg-slate-800">
              <div className="p-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    className="block w-full px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50 rounded-md dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <form onSubmit={handleSearch} className="flex">
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..." 
              className="w-64" 
            />
          </form>
          <ThemeToggle />
          <WishlistPopover />
          <CartPopover />
          <ProfileDropdown />
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(v => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white dark:bg-slate-900 dark:border-slate-700">
          <div className="container mx-auto flex flex-col gap-2 px-4 py-3">
            <form onSubmit={handleSearch}>
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..." 
              />
            </form>
            <NavLink to="/home" onClick={() => setOpen(false)} className="py-2 text-neutral-700 dark:text-slate-300">Home</NavLink>
            <NavLink to="/products" onClick={() => setOpen(false)} className="py-2 text-neutral-700 dark:text-slate-300">Products</NavLink>
            <div className="py-2">
              <span className="text-neutral-700 dark:text-slate-300">Categories</span>
              <div className="mt-2 grid grid-cols-2 gap-1">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    className="px-3 py-1 text-left text-sm text-neutral-600 hover:bg-neutral-50 rounded-md dark:text-slate-400 dark:hover:bg-slate-800"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <div className="py-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}


