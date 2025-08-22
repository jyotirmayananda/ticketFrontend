import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from './components/Toaster.jsx'
import { Sidebar } from './components/Sidebar.jsx'

function App() {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <main className="flex-1 p-6">
        <Suspense fallback={<div className="animate-pulse text-gray-500">Loading…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Toaster />
    </div>
  )
}

export default App
