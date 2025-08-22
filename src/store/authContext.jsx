import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../api/client.js'
import { showToast } from '../components/Toaster.jsx'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
      api.setToken(token)
      console.log('Token set:', token.substring(0, 20) + '...')
      // Optional: fetch profile
      api.get('/auth/me').then((res) => {
        console.log('User profile fetched:', res.data)
        setUser(res.data)
      }).catch((err) => {
        console.error('Failed to fetch user profile:', err)
        // If profile fetch fails, clear invalid token
        if (err.response?.status === 401) {
          setToken(null)
        }
      })
    } else {
      localStorage.removeItem('token')
      api.setToken(null)
      console.log('Token cleared')
    }
  }, [token])

  const login = async (email, password) => {
    setLoading(true)
    try {
      const res = await api.post('/auth/login', { email, password })
      setToken(res.data.token)
      setUser(res.data.user)
      showToast('Logged in')
      return true
    } catch (e) {
      showToast('Login failed')
      return false
    } finally {
      setLoading(false)
    }
  }

  const register = async (email, password, name) => {
    setLoading(true)
    try {
      const res = await api.post('/auth/register', { name, email, password })
      setToken(res.data.token)
      setUser(res.data.user)
      showToast('Registered')
      return true
    } catch (e) {
      showToast('Register failed')
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    showToast('Logged out')
  }

  const value = useMemo(() => ({ user, token, login, register, logout, loading }), [user, token, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}


