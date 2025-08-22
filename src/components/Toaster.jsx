import { useEffect, useState } from 'react'

export function Toaster() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    function onToast(event) {
      const detail = event.detail
      const id = crypto.randomUUID()
      setToasts((prev) => [...prev, { id, ...detail }])
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, detail.duration ?? 3000)
    }
    window.addEventListener('toast', onToast)
    return () => window.removeEventListener('toast', onToast)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      {toasts.map((t) => (
        <div key={t.id} className="bg-gray-900 text-white px-4 py-2 rounded shadow">
          {t.message}
        </div>
      ))}
    </div>
  )
}

export function showToast(message, duration = 3000) {
  const event = new CustomEvent('toast', { detail: { message, duration } })
  window.dispatchEvent(event)
}


