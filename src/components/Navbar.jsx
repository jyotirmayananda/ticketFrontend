import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../store/authContext.jsx'
import { useState, useEffect } from 'react'

export function Navbar() {
  const { user, logout } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)

  // Close user menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (showUserMenu && !event.target.closest('.user-menu-container')) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showUserMenu])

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
        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <Link className="text-sm nav-link hover:text-white transition-colors" to="/login">Login</Link>
              <Link className="text-sm btn-primary hover:brightness-110 transition-all" to="/register">Register</Link>
            </>
          ) : (
            <div className="relative user-menu-container">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/10"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                  {user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-white">{user.name || 'User'}</div>
                  <div className="text-xs text-muted">{user.role}</div>
                </div>
                <svg className="w-4 h-4 text-muted transition-transform" style={{transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0deg)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg shadow-xl z-50">
                  <div className="p-4 border-b border-white/10">
                    <div className="text-sm font-medium text-white">{user.name || 'User'}</div>
                    <div className="text-xs text-muted">{user.email}</div>
                    <div className="inline-block px-2 py-1 mt-1 text-xs font-medium rounded-full" style={{
                      background: user.role === 'admin' ? 'linear-gradient(135deg, #ef4444, #f97316)' :
                                user.role === 'agent' ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' :
                                'linear-gradient(135deg, #10b981, #22c55e)',
                      color: 'white'
                    }}>
                      {user.role}
                    </div>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={() => {
                        logout()
                        setShowUserMenu(false)
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-md transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}


