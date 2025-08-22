import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../store/authContext.jsx'

export function ProtectedRoute({ roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return <Outlet />
}


