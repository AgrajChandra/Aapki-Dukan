import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/atoms/Card.jsx'
import Input from '../components/atoms/Input.jsx'
import Button from '../components/atoms/Button.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function SignupPage() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(''); setSuccess('')
    try {
      await signup({ email, full_name: fullName, password })
      setSuccess('Account created. You can now sign in.')
      setTimeout(()=> navigate('/login/customer'), 800)
    } catch (err) {
      setError('Failed to create account. Email may already be registered.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-slate-900 p-6">
      <Card className="w-full max-w-md p-8 bg-white dark:bg-slate-800">
        <h2 className="text-2xl font-bold mb-4">Create your account</h2>
        {error && <div className="mb-4 rounded bg-red-100 px-3 py-2 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-300">{error}</div>}
        {success && <div className="mb-4 rounded bg-green-100 px-3 py-2 text-sm text-green-700 dark:bg-green-900/30 dark:text-green-300">{success}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Full name</label>
            <Input value={fullName} onChange={(e)=>setFullName(e.target.value)} placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <Input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <Input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="********" />
          </div>
          <Button type="submit" className="w-full">Sign up</Button>
          <p className="text-sm text-center">Already have an account? <a className="text-primary underline" onClick={()=>navigate('/login/customer')}>Sign in</a></p>
        </form>
      </Card>
    </div>
  )
}
