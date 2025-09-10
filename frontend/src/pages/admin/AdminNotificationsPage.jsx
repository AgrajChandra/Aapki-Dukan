import { Construction } from 'lucide-react'

export default function AdminNotificationsPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700 dark:bg-slate-800 dark:text-slate-300">
          <Construction size={28} />
        </div>
        <h1 className="text-2xl font-semibold text-neutral-800 dark:text-slate-200">Notifications - Coming Soon</h1>
        <p className="mt-1 text-neutral-600 dark:text-slate-400">This feature is under development and will be available shortly.</p>
      </div>
    </div>
  )
}


