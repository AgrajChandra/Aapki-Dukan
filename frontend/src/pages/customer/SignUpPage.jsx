import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/atoms/Card.jsx'
import Input from '../../components/atoms/Input.jsx'
import Button from '../../components/atoms/Button.jsx'
import { registerUser } from '../../api/auth.js'

export default function SignUpPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const canSubmit = fullName && email && password && confirmPassword && password === confirmPassword

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!canSubmit) return
    setLoading(true); setError('')
    try {
      await registerUser({ email, full_name: fullName, password, confirm_password: confirmPassword })
      navigate('/login/customer', { state: { success: 'Registration successful! Please log in to continue.' } })
    } catch (err) {
      setError('Registration failed. ' + (err?.message || ''))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-slate-900 p-6">
      <Card className="w-full max-w-md p-8 bg-white dark:bg-slate-800">
        <h2 className="text-2xl font-bold mb-4">Create your account</h2>
        {error && <div className="mb-4 rounded bg-red-100 px-3 py-2 text-sm text-red-700 dark:bg-red-900/30 dark:text-red-300">{error}</div>}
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
          <div>
            <label className="block text-sm mb-1">Confirm Password</label>
            <Input type="password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="********" />
            {password && confirmPassword && password !== confirmPassword && (
              <p className="text-xs text-red-600 mt-1">Passwords do not match</p>
            )}
          </div>
          <Button type="submit" className="w-full cursor-pointer" disabled={!canSubmit || loading}>
            {loading ? 'Creating...' : 'Sign up'}
          </Button>
          <p className="text-sm text-center">Already have an account? <a className="text-primary underline" onClick={()=>navigate('/login/customer')}>Sign in</a></p>
        </form>
      </Card>
    </div>
  )
}
