import { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginCustomer, loginAdmin, registerUser, me } from '../api/auth.js'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('auth_user')
    return savedUser ? JSON.parse(savedUser) : null
  })
  const [token, setToken] = useState(() => localStorage.getItem('auth_token') || null)
  const [role, setRole] = useState(() => localStorage.getItem('auth_role') || null)
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('auth_token'))

  useEffect(() => {
    if (!token) {
      setUser(null)
      setRole(null)
      localStorage.removeItem('auth_user')
      localStorage.removeItem('auth_role')
    }
  }, [token])

  const signup = async ({ email, full_name, password }) => {
    const created = await registerUser({ email, full_name, password })
    return created
  }

  const login = async ({ email, password, targetRole }) => {
    const res = targetRole === 'admin'
      ? await loginAdmin({ email, password })
      : await loginCustomer({ email, password })

    const accessToken = res.access_token
    setToken(accessToken)
    localStorage.setItem('auth_token', accessToken)

    const profile = await me({ token: accessToken })
    setUser(profile)
    localStorage.setItem('auth_user', JSON.stringify(profile))

    const detectedRole = profile.role
    setRole(detectedRole)
    localStorage.setItem('auth_role', detectedRole)

    setIsLoggedIn(true)

    if (detectedRole === 'admin') navigate('/admin/dashboard', { replace: true })
    else navigate('/home', { replace: true })

    return true
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUser(null)
    setToken(null)
    setRole(null)
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    localStorage.removeItem('auth_role')
    navigate('/', { replace: true })
  }

  const value = {
    user,
    token,
    isLoggedIn,
    role,
    signup,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
