import { StrictMode, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './store/authContext.jsx'
import { ProtectedRoute } from './components/ProtectedRoute.jsx'
import { ErrorBoundary } from './components/ErrorBoundary.jsx'

const LoginPage = lazy(() => import('./pages/Login.jsx'))
const RegisterPage = lazy(() => import('./pages/Register.jsx'))
const TicketListPage = lazy(() => import('./pages/tickets/TicketList.jsx'))
const TicketDetailPage = lazy(() => import('./pages/tickets/TicketDetail.jsx'))
const TicketCreatePage = lazy(() => import('./pages/tickets/TicketCreate.jsx'))
const KBListPage = lazy(() => import('./pages/kb/KBList.jsx'))
const KBEditorPage = lazy(() => import('./pages/kb/KBEditor.jsx'))
const SettingsPage = lazy(() => import('./pages/admin/Settings.jsx'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <TicketListPage /> },
      { path: 'tickets', element: <TicketListPage /> },
      { path: 'kb', element: <KBListPage /> },
      { path: 'kb/:id', element: <KBEditorPage /> },
      {
        element: <ProtectedRoute roles={['user', 'agent', 'admin']} />,
        children: [
          { path: 'tickets/new', element: <TicketCreatePage /> },
          { path: 'tickets/:id', element: <TicketDetailPage /> },
        ],
      },
      {
        element: <ProtectedRoute roles={['admin', 'agent']} />,
        children: [
          { path: 'admin/settings', element: <SettingsPage /> },
        ],
      },
    ],
  },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ErrorBoundary>
  </StrictMode>,
)
