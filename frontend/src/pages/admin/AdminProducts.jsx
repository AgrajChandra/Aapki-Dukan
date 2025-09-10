import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import ProductModal from '../../components/organisms/ProductModal.jsx'
import { useProducts } from '../../contexts/ProductContext.jsx'

export default function AdminProducts() {
  const { products: ctxProducts, deleteProduct, reloadProducts } = useProducts()
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const onlyLowStock = params.get('stock') === 'low'
  const displayed = onlyLowStock ? ctxProducts.filter(p => (p.stock ?? 0) < 10) : ctxProducts
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pendingDeleteId, setPendingDeleteId] = useState(null)
  const openConfirm = (id) => { setPendingDeleteId(id); setConfirmOpen(true) }
  const closeConfirm = () => { setPendingDeleteId(null); setConfirmOpen(false) }
  const doDelete = async () => {
    if (!pendingDeleteId) return
    await deleteProduct(pendingDeleteId)
    closeConfirm()
  }

  return (
    <div className="min-h-[80vh] p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-neutral-800 dark:text-slate-200">Products</h1>
        <button onClick={() => { setSelectedProduct(null); setIsModalOpen(true) }} className="rounded-lg bg-primary px-4 py-2 text-white hover:opacity-90">Add New Product</button>
      </div>
      <div className="rounded-xl border bg-white shadow-sm overflow-x-auto dark:bg-slate-900 dark:border-slate-700">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b dark:border-slate-700">
              <th className="py-2 px-3 text-neutral-700 dark:text-slate-300">Image</th>
              <th className="py-2 px-3 text-neutral-700 dark:text-slate-300">Name</th>
              <th className="py-2 px-3 text-neutral-700 dark:text-slate-300">Stock Quantity</th>
              <th className="py-2 px-3 text-neutral-700 dark:text-slate-300">Price</th>
              <th className="py-2 px-3 text-neutral-700 dark:text-slate-300">Status</th>
              <th className="py-2 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {displayed.map(p => {
              const low = (p.stock ?? 0) < 10
              return (
                <tr key={p.id} className={`border-b last:border-0 dark:border-slate-700 ${low ? 'bg-red-50/60 dark:bg-red-900/20' : ''}`}>
                  <td className="py-2 px-3"><img src={p.imageUrl} alt={p.name} className="h-12 w-12 object-cover rounded" /></td>
                  <td className="py-2 px-3 text-neutral-800 dark:text-slate-200">{p.name}</td>
                  <td className="py-2 px-3 text-neutral-800 dark:text-slate-200">{p.stock ?? 0}</td>
                  <td className="py-2 px-3 text-neutral-800 dark:text-slate-200">₹{p.offerPrice ?? p.price}</td>
                  <td className="py-2 px-3 text-neutral-800 dark:text-slate-200">{(p.stock ?? 0) > 0 ? 'In Stock' : 'Out of Stock'}</td>
                  <td className="py-2 px-3 text-right space-x-2">
                    <button onClick={() => { setSelectedProduct(p); setIsModalOpen(true) }} className="inline-flex items-center gap-1 rounded-md border px-3 py-1 text-sm text-neutral-700 hover:bg-neutral-50 dark:text-slate-300 dark:border-slate-600 dark:hover:bg-slate-800"><Pencil size={14} /> Edit</button>
                    <button onClick={() => openConfirm(p.id)} className="inline-flex items-center gap-1 rounded-md border border-red-300 px-3 py-1 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:border-red-700 dark:hover:bg-red-900/20"><Trash2 size={14} /> Delete</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Confirmation Modal (simple custom) */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-slate-900 dark:border dark:border-slate-700">
            <h3 className="text-lg font-semibold mb-2">Confirm Deletion</h3>
            <p className="text-sm text-neutral-700 dark:text-slate-300">Are you sure you want to delete this product? This action cannot be undone.</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={closeConfirm} className="rounded-md border px-4 py-2 text-sm">Cancel</button>
              <button onClick={doDelete} className="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:opacity-90">Confirm Delete</button>
            </div>
          </div>
        </div>
      )}

      <ProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} productToEdit={selectedProduct} />
    </div>
  )
}


