import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../api/client.js'
import { showToast } from '../../components/Toaster.jsx'

export default function TicketCreate() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [attachments, setAttachments] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  function validate() {
    const errs = {}
    if (!title.trim()) errs.title = 'Title is required'
    if (!description.trim()) errs.description = 'Description is required'
    if (category && !['billing', 'tech', 'shipping', 'other'].includes(category)) {
      errs.category = 'Invalid category selected'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    
    setLoading(true)
    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        category: category || undefined,
        attachments: attachments.split(',').map((s) => s.trim()).filter(Boolean),
      }
      
      // Debug: Check if we have a token
      const token = localStorage.getItem('token')
      if (!token) {
        showToast('No authentication token found. Please login again.')
        return
      }
      
      const res = await api.post('/tickets', payload)
      showToast('Ticket created successfully!')
      navigate(`/tickets/${res.data.id}`)
    } catch (e) {
      console.error('Ticket creation error:', e)
      if (e.response?.status === 401) {
        showToast('Authentication failed. Please login again.')
        // Clear invalid token and redirect to login
        localStorage.removeItem('token')
        navigate('/login')
      } else {
        showToast(e.response?.data?.error || 'Failed to create ticket')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto card-glass">
      <h1 className="text-xl font-semibold mb-4">Create Ticket</h1>
      <form onSubmit={onSubmit} className="space-y-4" aria-label="ticket-create-form">
        <div>
          <label htmlFor="title" className="label">Title</label>
          <input id="title" aria-label="Title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} required />
          {errors.title && <div className="text-sm text-red-500 mt-1">{errors.title}</div>}
        </div>
        <div>
          <label htmlFor="description" className="label">Description</label>
          <textarea id="description" aria-label="Description" className="input" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} required />
          {errors.description && <div className="text-sm text-red-500 mt-1">{errors.description}</div>}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Category (optional)</label>
            <div className="relative">
                             <select 
                 className="input appearance-none pr-10 cursor-pointer hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 !bg-gradient-to-r !from-blue-500 !to-purple-600 hover:!from-blue-600 hover:!to-purple-700 !text-white" 
                 value={category} 
                 onChange={(e) => setCategory(e.target.value)}
               >
                                 <option value="" className="!text-gray-200 !bg-gray-800">Choose a category</option>
                 <option value="billing" className="!text-white !bg-gray-800 py-2">💰 Billing & Payments</option>
                 <option value="tech" className="!text-white !bg-gray-800 py-2">🔧 Technical Support</option>
                 <option value="shipping" className="!text-white !bg-gray-800 py-2">📦 Shipping & Delivery</option>
                 <option value="other" className="!text-white !bg-gray-800 py-2">❓ Other</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            {errors.category && <div className="text-sm text-red-500 mt-1">{errors.category}</div>}
          </div>
          <div>
            <label className="label">Attachment URLs (optional, comma separated)</label>
            <input className="input" value={attachments} onChange={(e) => setAttachments(e.target.value)} />
          </div>
        </div>
        <button disabled={loading} className="btn-primary disabled:opacity-50">{loading ? 'Submitting…' : 'Submit'}</button>
      </form>
    </div>
  )
}


