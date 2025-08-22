import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../../api/client.js'
import { useAuth } from '../../store/authContext.jsx'
import { AgentSuggestion } from '../../components/AgentSuggestion.jsx'
import { AuditTimeline } from '../../components/AuditTimeline.jsx'
import { showToast } from '../../components/Toaster.jsx'

export default function TicketDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const [ticket, setTicket] = useState(null)
  const [reply, setReply] = useState('')
  const [loading, setLoading] = useState(true)
  const [assignee, setAssignee] = useState('')

  useEffect(() => {
    setLoading(true)
    api.get(`/tickets/${id}`).then((res) => {
      setTicket(res.data)
      setReply(res.data.suggestion?.draft ?? '')
      setAssignee(res.data.assignee?.email ?? '')
    }).finally(() => setLoading(false))
  }, [id])

  async function sendReply() {
    try {
      await api.post(`/tickets/${id}/reply`, { message: reply })
      showToast('Reply sent')
    } catch (e) {
      showToast('Failed to send reply')
    }
  }
  async function assign() {
    if (!assignee.trim()) {
      showToast('Please enter an assignee email')
      return
    }
    
    try {
      console.log('Assigning ticket to:', assignee)
      const response = await api.post(`/tickets/${id}/assign`, { assignee: assignee.trim() })
      console.log('Assignment response:', response)
      showToast('Ticket assigned successfully!')
      
      // Refresh ticket data to show new assignee
      const updatedTicket = await api.get(`/tickets/${id}`)
      setTicket(updatedTicket.data)
      setAssignee('') // Clear input after successful assignment
    } catch (e) {
      console.error('Assignment error:', e)
      if (e.response?.status === 403) {
        showToast('You do not have permission to assign tickets')
      } else if (e.response?.status === 404) {
        showToast('Assignee not found. Please check the email address.')
      } else if (e.response?.status === 400) {
        showToast(e.response.data.error || 'Invalid assignee email')
      } else {
        showToast('Failed to assign ticket. Please try again.')
      }
    }
  }

  if (loading) return <div className="animate-pulse text-gray-500">Loading…</div>
  if (!ticket) return <div className="text-sm text-gray-500">Ticket not found</div>

  return (
          <div className="space-y-4">
        <div className="card-glass p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold">{ticket.title}</h1>
            <div className="flex items-center gap-4">
              <div className="text-sm text-muted">Status: {ticket.status}</div>
              <div className="text-sm text-gray-400">Your role: {user?.role || 'unknown'}</div>
            </div>
          </div>
        <p className="mt-2 whitespace-pre-wrap">{ticket.description}</p>
        
        {/* Assignment Section - Only show for agents and admins */}
        {(user?.role === 'agent' || user?.role === 'admin') && (
          <div className="mt-3 p-3 bg-gray-800/30 rounded-lg border border-gray-700">
            <div className="text-sm font-medium mb-2">Assign Ticket</div>
            <div className="flex items-center gap-2">
              <input 
                className="input !py-1 text-sm flex-1" 
                placeholder="Enter assignee email (e.g., user@example.com)" 
                value={assignee} 
                onChange={(e) => setAssignee(e.target.value)} 
              />
              <button 
                className="text-sm btn-primary" 
                onClick={assign}
                disabled={!assignee.trim()}
              >
                Assign
              </button>
            </div>
            {ticket.assignee && (
              <div className="mt-2 text-sm text-gray-400">
                Currently assigned to: {ticket.assignee.email || ticket.assignee}
              </div>
            )}
          </div>
        )}
        
        {/* Show current assignee for all users */}
        {ticket.assignee && !(user?.role === 'agent' || user?.role === 'admin') && (
          <div className="mt-3 text-sm text-gray-400">
            Assigned to: {ticket.assignee.email || ticket.assignee}
          </div>
        )}
        {Array.isArray(ticket.conversation) && ticket.conversation.length > 0 && (
          <div className="mt-4">
            <div className="text-sm font-medium mb-2">Conversation</div>
            <ul className="space-y-2">
              {ticket.conversation.map((m, idx) => (
                <li key={idx} className="card-glass p-2">
                  <div className="text-xs text-muted mb-1">{m.author} • {new Date(m.timestamp).toLocaleString()}</div>
                  <div className="whitespace-pre-wrap">{m.message}</div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 space-y-4">
          <AgentSuggestion
            draft={ticket.suggestion?.draft}
            citations={ticket.suggestion?.citations}
            confidence={ticket.suggestion?.confidence ?? 0}
            status={ticket.suggestion?.status}
          />
          <div className="card-glass p-3">
            <div className="text-sm font-medium mb-2">Reply Editor</div>
            <textarea className="input" rows="4" value={reply} onChange={(e) => setReply(e.target.value)} />
            <div className="mt-2 flex gap-2">
              <button className="btn-primary" onClick={() => setReply(ticket.suggestion?.draft ?? '')}>Accept Draft</button>
              <button className="btn-primary" onClick={sendReply}>Send</button>
            </div>
          </div>
        </div>
        <div>
          <div className="card-glass p-3">
            <div className="text-sm font-medium mb-2">Audit Timeline</div>
            <AuditTimeline events={ticket.audit ?? []} />
          </div>
        </div>
      </div>
    </div>
  )
}


