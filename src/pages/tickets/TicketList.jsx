import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../api/client.js'
import { useAuth } from '../../store/authContext.jsx'

export default function TicketList() {
  const { user } = useAuth()
  const [tickets, setTickets] = useState([])
  const [status, setStatus] = useState('')
  const [mine, setMine] = useState(false)
  const [loading, setLoading] = useState(true)
  const [showStatusDropdown, setShowStatusDropdown] = useState(false)

  const statusOptions = [
    { value: '', label: 'All statuses', color: 'text-muted' },
    { value: 'open', label: '🟢 Open', color: 'text-green-400' },
    { value: 'pending', label: '🟡 Pending', color: 'text-yellow-400' },
    { value: 'closed', label: '🔴 Closed', color: 'text-red-400' }
  ]

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (showStatusDropdown && !event.target.closest('.status-dropdown-container')) {
        setShowStatusDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showStatusDropdown])

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (status) params.status = status
    if (mine) params.mine = true
    api.get('/tickets', { params })
      .then((res) => {
        if (Array.isArray(res.data)) {
          setTickets(res.data)
        } else {
          console.error('Expected array but got:', res.data)
          setTickets([])
        }
      })
      .catch((error) => {
        console.error('Failed to fetch tickets:', error)
        setTickets([])
      })
      .finally(() => setLoading(false))
  }, [status, mine])

  const selectedStatus = statusOptions.find(s => s.value === status)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">All Tickets</h1>
        <Link className="btn-primary text-sm" to="/tickets/new">Create</Link>
      </div>

      <div className="flex gap-2">
        <div className="relative status-dropdown-container">
          <button
            type="button"
            onClick={() => setShowStatusDropdown(!showStatusDropdown)}
            className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/10 text-left min-w-[140px]"
          >
            <span className={selectedStatus?.color || 'text-muted'}>
              {selectedStatus?.label || 'All statuses'}
            </span>
            <svg className="w-4 h-4 text-muted transition-transform" style={{transform: showStatusDropdown ? 'rotate(180deg)' : 'rotate(0deg)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {showStatusDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg shadow-xl z-50 min-w-[140px]">
              {statusOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setStatus(option.value)
                    setShowStatusDropdown(false)
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/10 transition-all first:rounded-t-lg last:rounded-b-lg"
                >
                  <span className={option.color}>{option.label}</span>
                  {status === option.value && (
                    <svg className="w-4 h-4 ml-auto text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} />
          My tickets
        </label>
      </div>

      {loading ? (
        <div className="animate-pulse text-gray-500">Loading tickets…</div>
      ) : tickets.length === 0 ? (
        <div className="text-sm text-gray-500">No tickets yet</div>
      ) : (
        <div className="card-glass overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="py-2 px-3">ID</th>
                <th className="py-2 px-3">Title</th>
                <th className="py-2 px-3">Status</th>
                <th className="py-2 px-3">Assignee</th>
                <th className="py-2 px-3">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id} className="border-t border-gray-800">
                  <td className="py-2 px-3">{t.key ?? t.id}</td>
                  <td className="py-2 px-3">
                    <Link className="link-primary font-medium" to={`/tickets/${t.id}`}>{t.title}</Link>
                  </td>
                  <td className="py-2 px-3">
                    <span className="px-2 py-1 rounded text-xs" style={{background:'rgba(255,255,255,0.06)', border:'1px solid #262626'}}>{t.status}</span>
                  </td>
                  <td className="py-2 px-3">{t.assignee?.email ?? 'Unassigned'}</td>
                  <td className="py-2 px-3 text-muted">{t.updatedAt ? new Date(t.updatedAt).toLocaleDateString() : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}


