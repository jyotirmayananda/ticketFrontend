import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../store/authContext.jsx'

export default function Register() {
  const { register, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [errors, setErrors] = useState({})
  const [activeRole, setActiveRole] = useState('user')
  const navigate = useNavigate()

  function validate() {
    const errs = {}
    if (!name || name.length < 2) errs.name = 'Name required'
    if (!email.includes('@')) errs.email = 'Valid email required'
    if (password.length < 6) errs.password = 'Min 6 chars'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (activeRole !== 'user') return
    if (!validate()) return
    const ok = await register(email, password, name)
    if (ok) navigate('/')
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="card-glass w-full max-w-md" aria-label="register-form">
        <h1 className="text-2xl font-semibold mb-4">Create account</h1>
        <div className="role-tabs mb-4">
          <button type="button" className={`role-tab ${activeRole === 'user' ? 'role-tab--active' : ''}`} onClick={() => setActiveRole('user')}>User</button>
          <button type="button" className={`role-tab ${activeRole === 'agent' ? 'role-tab--active' : ''}`} onClick={() => setActiveRole('agent')}>Agent</button>
          <button type="button" className={`role-tab ${activeRole === 'admin' ? 'role-tab--active' : ''}`} onClick={() => setActiveRole('admin')}>Admin</button>
        </div>
        {activeRole !== 'user' && (
          <div className="text-sm text-muted mb-3">
            Registration for {activeRole} is not open. Please contact an admin to grant {activeRole} access.
          </div>
        )}
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="label">Name</label>
            <input aria-label="name" className="input" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} />
            {errors.name && <div role="alert" className="text-sm" style={{color:'#fca5a5'}}>{errors.name}</div>}
          </div>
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
          <button disabled={loading || activeRole !== 'user'} className="btn-primary w-full disabled:opacity-50">{activeRole !== 'user' ? 'Register disabled for this role' : (loading ? 'Creating…' : 'Register')}</button>
        </form>
        <div className="text-sm text-muted mt-4">Have an account? <Link className="link-primary" to="/login">Login</Link></div>
      </div>
    </div>
  )
}


