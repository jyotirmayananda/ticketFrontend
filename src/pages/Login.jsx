import { useMemo, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../store/authContext.jsx'

export default function Login() {
  const { login, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [activeRole, setActiveRole] = useState('user')

  const roleStyles = useMemo(() => ({
    admin: 'btn-admin',
    agent: 'btn-agent',
    user: 'btn-user',
  }), [])
  const navigate = useNavigate()

  function validate() {
    const errs = {}
    if (!email.includes('@')) errs.email = 'Valid email required'
    if (password.length < 6) errs.password = 'Min 6 chars'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    const ok = await login(email, password)
    if (ok) navigate('/')
  }

  async function quickLogin(role) {
    const creds = {
      admin: { email: 'admin@helpdesk.com', password: 'password123' },
      agent: { email: 'agent@helpdesk.com', password: 'password123' },
      user: { email: 'john@example.com', password: 'password123' },
    }
    const c = creds[role]
    if (!c) return
    const ok = await login(c.email, c.password)
    if (ok) navigate('/')
  }

  function selectRole(role) {
    setActiveRole(role)
    const presets = {
      admin: { email: 'admin@helpdesk.com', password: 'password123' },
      agent: { email: 'agent@helpdesk.com', password: 'password123' },
      user: { email: 'john@example.com', password: 'password123' },
    }
    setEmail(presets[role].email)
    setPassword(presets[role].password)
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="card-glass w-full max-w-md" aria-label="login-form">
        <h1 className="text-2xl font-semibold mb-6">Login</h1>
        <div className="role-tabs mb-4">
          <button type="button" className={`role-tab ${activeRole === 'admin' ? 'role-tab--active' : ''}`} onClick={() => selectRole('admin')}>Admin</button>
          <button type="button" className={`role-tab ${activeRole === 'agent' ? 'role-tab--active' : ''}`} onClick={() => selectRole('agent')}>Agent</button>
          <button type="button" className={`role-tab ${activeRole === 'user' ? 'role-tab--active' : ''}`} onClick={() => selectRole('user')}>User</button>
        </div>
        
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="label">Email</label>
            <input aria-label="email" className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            {errors.email && <div role="alert" className="text-sm" style={{color:'#fca5a5'}}>{errors.email}</div>}
          </div>
          <div>
            <label className="label">Password</label>
            <input aria-label="password" type="password" className="input" placeholder="••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            {errors.password && <div role="alert" className="text-sm" style={{color:'#fca5a5'}}>{errors.password}</div>}
          </div>
          <button disabled={loading} className="btn-primary w-full disabled:opacity-50">{loading ? 'Signing in…' : 'Login'}</button>
        </form>
        <div className="text-sm text-muted mt-4">No account? <Link className="link-primary" to="/register">Register</Link></div>
      </div>
    </div>
  )
}


