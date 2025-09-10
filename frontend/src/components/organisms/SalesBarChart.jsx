import { ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar } from 'recharts'
import { monthlySalesData } from '../../data/adminMockData.js'

export default function SalesBarChart() {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm dark:bg-slate-900 dark:border-slate-700">
      <h3 className="mb-3 text-sm font-medium text-neutral-700 dark:text-slate-300">Monthly Sales</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlySalesData} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-slate-700" />
            <XAxis dataKey="name" tick={{ fill: 'currentColor' }} className="text-neutral-600 dark:text-slate-400" label={{ value: 'Month', position: 'insideBottom', offset: -2 }} />
            <YAxis tick={{ fill: 'currentColor' }} className="text-neutral-600 dark:text-slate-400" label={{ value: 'Sales (₹)', angle: -90, position: 'insideLeft' }} />
            <Tooltip contentStyle={{ backgroundColor: 'rgb(15 23 42 / 0.95)', border: '1px solid rgb(71 85 105)', color: 'white' }} labelStyle={{ color: 'white' }} />
            <Bar dataKey="sales" fill="#6366f1" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}


