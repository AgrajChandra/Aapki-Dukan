import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'
import { categoryDistributionData } from '../../data/adminMockData.js'

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444']

export default function CategoryPieChart() {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm dark:bg-slate-900 dark:border-slate-700">
      <h3 className="mb-3 text-sm font-medium text-neutral-700 dark:text-slate-300">Top Selling Categories</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={categoryDistributionData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
              {categoryDistributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: 'rgb(15 23 42 / 0.95)', border: '1px solid rgb(71 85 105)', color: 'white' }} labelStyle={{ color: 'white' }} />
            <Legend wrapperStyle={{ color: 'currentColor' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}


