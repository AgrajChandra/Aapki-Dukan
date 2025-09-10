import { useNavigate } from 'react-router-dom'
import { Users, Shield } from 'lucide-react'

export default function RoleSelectionPage() {
  const navigate = useNavigate()
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
        <button onClick={() => navigate('/login/customer')} className="group rounded-2xl border bg-white p-8 text-left shadow hover:shadow-lg transition dark:bg-slate-900 dark:border-slate-700 cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-primary/10 p-3 text-primary dark:text-primary-400"><Users /></div>
            <div>
              <h2 className="text-xl font-semibold">Customer Login</h2>
              <p className="text-sm text-neutral-600 dark:text-slate-400">Shop products, manage cart and wishlist.</p>
            </div>
          </div>
          <div className="mt-6">
            <span className="inline-block rounded-lg bg-primary px-4 py-2 text-white group-hover:translate-x-1 transition cursor-pointer">Login Now</span>
          </div>
        </button>
        <button onClick={() => navigate('/login/admin')} className="group rounded-2xl border bg-white p-8 text-left shadow hover:shadow-lg transition dark:bg-slate-900 dark:border-slate-700 cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-amber-500/10 p-3 text-amber-600 dark:text-amber-400"><Shield /></div>
            <div>
              <h2 className="text-xl font-semibold">Admin Login</h2>
              <p className="text-sm text-neutral-600 dark:text-slate-400">Access dashboard, orders, and inventory.</p>
            </div>
          </div>
          <div className="mt-6">
            <span className="inline-block rounded-lg bg-amber-600 px-4 py-2 text-white group-hover:translate-x-1 transition cursor-pointer">Login Now</span>
          </div>
        </button>
      </div>
    </div>
  )
}


