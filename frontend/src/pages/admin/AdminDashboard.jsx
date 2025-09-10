import { useMemo } from 'react'
import { IndianRupee, ShoppingBag, Users, AlertTriangle } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { products } from '../../data/mockData.js'
import SalesBarChart from '../../components/organisms/SalesBarChart.jsx'
import CategoryPieChart from '../../components/organisms/CategoryPieChart.jsx'

const recentOrders = [
  { id: 'o1005', customer: 'Aarav Singh', total: 12999, status: 'Shipped' },
  { id: 'o1004', customer: 'Priya Sharma', total: 4799, status: 'Processing' },
  { id: 'o1003', customer: 'Rahul Mehta', total: 23999, status: 'Delivered' },
  { id: 'o1002', customer: 'Sneha Patel', total: 9519, status: 'Delivered' },
  { id: 'o1001', customer: 'Vikram Rao', total: 7199, status: 'Cancelled' },
]

export default function AdminDashboard() {
  const location = useLocation()
  const navigate = useNavigate()
  const lowStockCount = useMemo(() => products.filter(p => (p.stock ?? 0) < 10).length, [])

  return (
    <div className="min-h-[80vh] flex">
      <aside className="w-60 shrink-0 border-r bg-white dark:bg-slate-900 dark:border-slate-700">
        <div className="p-4 text-lg font-bold">Admin</div>
        <nav className="flex flex-col px-2">
          <Link className={`rounded px-3 py-2 text-sm ${location.pathname.includes('/admin/dashboard') ? 'bg-neutral-100 dark:bg-slate-800' : ''}`} to="/admin/dashboard">Dashboard</Link>
          <Link className={`rounded px-3 py-2 text-sm ${location.pathname.includes('/admin/products') ? 'bg-neutral-100 dark:bg-slate-800' : ''}`} to="/admin/products">Products</Link>
        </nav>
      </aside>
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-6 text-neutral-800 dark:text-slate-200">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard icon={<IndianRupee />} label="Total Revenue" value="₹5,40,300" />
          <StatCard icon={<ShoppingBag />} label="Total Orders" value="1,250" />
          <StatCard icon={<Users />} label="New Customers" value="78" />
          <StatCard onClick={() => navigate('/admin/products?stock=low')} isLink icon={<AlertTriangle />} label="Low Stock Items" value={String(lowStockCount)} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <SalesBarChart />
          <CategoryPieChart />
        </div>
        <section className="rounded-xl border bg-white p-4 shadow-sm dark:bg-slate-900 dark:border-slate-700">
          <h2 className="font-medium mb-3 text-neutral-800 dark:text-slate-200">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b dark:border-slate-700">
                  <th className="py-2 text-neutral-700 dark:text-slate-300">Order ID</th>
                  <th className="py-2 text-neutral-700 dark:text-slate-300">Customer</th>
                  <th className="py-2 text-neutral-700 dark:text-slate-300">Total</th>
                  <th className="py-2 text-neutral-700 dark:text-slate-300">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(o => (
                  <tr key={o.id} className="border-b last:border-0 dark:border-slate-700">
                    <td className="py-2 text-neutral-800 dark:text-slate-200">{o.id}</td>
                    <td className="py-2 text-neutral-800 dark:text-slate-200">{o.customer}</td>
                    <td className="py-2 text-neutral-800 dark:text-slate-200">₹{o.total}</td>
                    <td className="py-2 text-neutral-800 dark:text-slate-200">{o.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

function StatCard({ icon, label, value, onClick, isLink }) {
  return (
    <div onClick={onClick} className={`rounded-xl border bg-white p-4 shadow-sm flex items-center gap-3 dark:bg-slate-900 dark:border-slate-700 ${isLink ? 'cursor-pointer hover:ring-2 hover:ring-amber-500/30' : ''}`}>
      <div className="p-2 rounded-lg bg-neutral-100 text-neutral-700 dark:bg-slate-800 dark:text-slate-300">{icon}</div>
      <div>
        <div className="text-xs text-neutral-600 dark:text-slate-400">{label}</div>
        <div className="text-lg font-semibold">{value}</div>
      </div>
    </div>
  )
}


