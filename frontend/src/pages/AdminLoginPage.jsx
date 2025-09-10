import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function AdminLoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      await login({ email, password, targetRole: 'admin' })
    } catch (err) {
      setError('Invalid credentials')
    }
  }

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center">
      <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center blur-sm opacity-60" />
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-2xl border bg-white/80 p-8 shadow-lg backdrop-blur dark:bg-slate-900/80 dark:border-slate-700">
        <div className="text-center mb-6">
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">Admin Panel</div>
          <div className="text-sm text-neutral-600 dark:text-slate-400">Administrator Login</div>
        </div>
        {error && <div className="mb-4 rounded bg-red-100 px-3 py-2 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-300">{error}</div>}
        <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Email</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="mb-4 w-full rounded-lg border px-3 py-2 text-neutral-800 dark:text-slate-200 placeholder:text-neutral-400 dark:placeholder:text-slate-500 dark:bg-slate-800 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/40" />
        <label className="block text-sm mb-1 text-neutral-700 dark:text-slate-300">Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} className="mb-6 w-full rounded-lg border px-3 py-2 text-neutral-800 dark:text-slate-200 placeholder:text-neutral-400 dark:placeholder:text-slate-500 dark:bg-slate-800 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/40" />
        <button type="submit" className="w-full rounded-lg bg-amber-600 px-4 py-2 font-medium text-white hover:opacity-90 cursor-pointer">Login</button>
      </form>
    </div>
  )
}


