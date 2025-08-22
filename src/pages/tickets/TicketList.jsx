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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">All Tickets</h1>
        <Link className="btn-primary text-sm" to="/tickets/new">Create</Link>
      </div>

      <div className="flex gap-2">
        <select className="input !py-1" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="open">Open</option>
          <option value="pending">Pending</option>
          <option value="closed">Closed</option>
        </select>
        <label className="inline-flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} /> My tickets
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


