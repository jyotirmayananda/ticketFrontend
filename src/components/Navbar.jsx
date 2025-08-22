import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../store/authContext.jsx'

export function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="navbar-dark">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="font-semibold text-white">Smart Helpdesk</Link>
        <nav className="flex items-center gap-4">
          {user && (
            <>
              <NavLink to="/tickets" className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}>Tickets</NavLink>
              <NavLink to="/kb" className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}>KB</NavLink>
              {(user.role === 'admin' || user.role === 'agent') && (
                <NavLink to="/admin/settings" className={({ isActive }) => isActive ? 'nav-link-active' : 'nav-link'}>Settings</NavLink>
              )}
            </>
          )}
        </nav>
        <div className="flex items-center gap-2">
          {!user ? (
            <>
              <Link className="text-sm nav-link" to="/login">Login</Link>
              <Link className="text-sm btn-primary" to="/register">Register</Link>
            </>
          ) : (
            <>
              <span className="text-sm text-muted">{user.email} ({user.role})</span>
              <button className="text-sm" style={{color:'#f87171'}} onClick={logout}>Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}


