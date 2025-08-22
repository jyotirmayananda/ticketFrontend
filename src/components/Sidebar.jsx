import { NavLink, Link } from 'react-router-dom'
import { useAuth } from '../store/authContext.jsx'

export function Sidebar() {
  const { user, logout } = useAuth()

  return (
    <aside className="h-screen sticky top-0 w-64 p-4 flex flex-col gap-4 border-r border-gray-800" style={{backgroundColor:'rgba(10,10,10,0.6)', backdropFilter:'blur(10px)'}}>
      <div className="flex items-center gap-2 px-2">
        <div style={{width:24,height:24,borderRadius:6,background:'linear-gradient(135deg, #992cff, #7c3aed)'}} />
        <Link to="/" className="font-semibold text-white">Agentic Helpdesk</Link>
      </div>

      <nav className="flex-1 space-y-1">
        <NavLink to="/tickets" className={({ isActive }) => isActive ? 'nav-link-active block px-3 py-2 rounded' : 'nav-link block px-3 py-2 rounded'}>
          All Tickets
        </NavLink>
        <NavLink to="/tickets/new" className={({ isActive }) => isActive ? 'nav-link-active block px-3 py-2 rounded' : 'nav-link block px-3 py-2 rounded'}>
          New Ticket
        </NavLink>
        <NavLink to="/kb" className={({ isActive }) => isActive ? 'nav-link-active block px-3 py-2 rounded' : 'nav-link block px-3 py-2 rounded'}>
          Knowledge Base
        </NavLink>
      </nav>

      <div className="space-y-1">
        {(user?.role === 'admin' || user?.role === 'agent') && (
          <NavLink to="/admin/settings" className={({ isActive }) => isActive ? 'nav-link-active block px-3 py-2 rounded' : 'nav-link block px-3 py-2 rounded'}>
            Settings
          </NavLink>
        )}

        {!user ? (
          <div className="flex items-center justify-between px-2">
            <Link className="link-primary text-sm" to="/login">Login</Link>
            <Link className="btn-primary text-sm" to="/register">Register</Link>
          </div>
        ) : (
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-sm text-muted">
              <div style={{width:24,height:24,borderRadius:'9999px',background:'#262626'}} className="flex items-center justify-center">{user.email?.[0]?.toUpperCase() ?? '?'}</div>
              <span>{user.email}</span>
            </div>
            <button className="text-sm" style={{color:'#f87171'}} onClick={logout}>Logout</button>
          </div>
        )}
      </div>
    </aside>
  )
}


