import { NavLink, Link } from 'react-router-dom'
import { useAuth } from '../store/authContext.jsx'

export function Sidebar() {
  const { user, logout } = useAuth()

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'from-red-500 to-orange-500'
      case 'agent': return 'from-blue-500 to-cyan-500'
      case 'user': return 'from-green-500 to-emerald-500'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return '👑'
      case 'agent': return '🛠️'
      case 'user': return '👤'
      default: return '❓'
    }
  }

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
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-lg p-3">
            {/* User Profile Section */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-white truncate">
                  {user.name || 'User'}
                </div>
                <div className="text-xs text-muted truncate">
                  {user.email}
                </div>
              </div>
            </div>

            {/* Role Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm">{getRoleIcon(user.role)}</span>
              <div 
                className="px-2 py-1 text-xs font-medium rounded-full text-white"
                style={{
                  background: `linear-gradient(135deg, ${getRoleColor(user.role).split(' ')[0]}, ${getRoleColor(user.role).split(' ')[2]})`
                }}
              >
                {user.role}
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-md transition-all border border-red-500/20 hover:border-red-500/40"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}


