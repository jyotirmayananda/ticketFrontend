import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../store/authContext.jsx'
import TicketCreate from '../pages/tickets/TicketCreate.jsx'
import TicketDetail from '../pages/tickets/TicketDetail.jsx'
import { api } from '../api/client.js'

// Mock the API client
vi.mock('../api/client.js', () => ({
  api: {
    post: vi.fn(),
    get: vi.fn(),
    setToken: vi.fn()
  }
}))

// Mock the toast component
vi.mock('../components/Toaster.jsx', () => ({
  showToast: vi.fn()
}))

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  )
}

describe('Ticket Workflow', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('Ticket Creation', () => {
    it('should render ticket creation form', () => {
      renderWithProviders(<TicketCreate />)
      
      expect(screen.getByText('Create Ticket')).toBeInTheDocument()
      expect(screen.getByLabelText('Title')).toBeInTheDocument()
      expect(screen.getByLabelText('Description')).toBeInTheDocument()
      expect(screen.getByText('Submit')).toBeInTheDocument()
    })

    it('should validate required fields', async () => {
      renderWithProviders(<TicketCreate />)
      
      const submitButton = screen.getByText('Submit')
      fireEvent.click(submitButton)
      
      await waitFor(() => {
        expect(screen.getByText('Title is required')).toBeInTheDocument()
        expect(screen.getByText('Description is required')).toBeInTheDocument()
      })
    })

    it('should submit ticket successfully', async () => {
      const mockResponse = { data: { id: 'ticket-123' } }
      api.post.mockResolvedValue(mockResponse)
      
      renderWithProviders(<TicketCreate />)
      
      // Fill form
      fireEvent.change(screen.getByLabelText('Title'), {
        target: { value: 'Test Ticket' }
      })
      fireEvent.change(screen.getByLabelText('Description'), {
        target: { value: 'This is a test ticket description' }
      })
      
      // Submit
      fireEvent.click(screen.getByText('Submit'))
      
      await waitFor(() => {
        expect(api.post).toHaveBeenCalledWith('/tickets', {
          title: 'Test Ticket',
          description: 'This is a test ticket description',
          category: undefined,
          attachments: []
        })
      })
    })

    it('should handle category selection', async () => {
      const mockResponse = { data: { id: 'ticket-123' } }
      api.post.mockResolvedValue(mockResponse)
      
      renderWithProviders(<TicketCreate />)
      
      // Fill required fields
      fireEvent.change(screen.getByLabelText('Title'), {
        target: { value: 'Test Ticket' }
      })
      fireEvent.change(screen.getByLabelText('Description'), {
        target: { value: 'Test description' }
      })
      
      // Select category
      const categorySelect = screen.getByDisplayValue('Select category (optional)')
      fireEvent.change(categorySelect, { target: { value: 'billing' } })
      
      // Submit
      fireEvent.click(screen.getByText('Submit'))
      
      await waitFor(() => {
        expect(api.post).toHaveBeenCalledWith('/tickets', expect.objectContaining({
          category: 'billing'
        }))
      })
    })
  })

  describe('Ticket Detail', () => {
    const mockTicket = {
      id: 'ticket-123',
      title: 'Test Ticket',
      description: 'Test description',
      status: 'waiting_human',
      category: 'billing',
      createdBy: { email: 'user@example.com' },
      assignee: null,
      conversation: [],
      suggestion: {
        draft: 'Here is a suggested reply...',
        citations: [{ id: '1', title: 'KB Article 1' }],
        confidence: 0.85,
        status: 'waiting_human'
      },
      audit: [
        {
          id: '1',
          actor: 'system',
          action: 'triage_start',
          timestamp: new Date().toISOString(),
          meta: {}
        }
      ]
    }

    beforeEach(() => {
      api.get.mockResolvedValue({ data: mockTicket })
    })

    it('should render ticket details', async () => {
      renderWithProviders(<TicketDetail />)
      
      await waitFor(() => {
        expect(screen.getByText('Test Ticket')).toBeInTheDocument()
        expect(screen.getByText('Test description')).toBeInTheDocument()
        expect(screen.getByText('Status: waiting_human')).toBeInTheDocument()
      })
    })

    it('should show AI suggestion for agents', async () => {
      // Mock user as agent
      vi.spyOn(require('../store/authContext.jsx'), 'useAuth').mockReturnValue({
        user: { role: 'agent' }
      })
      
      renderWithProviders(<TicketDetail />)
      
      await waitFor(() => {
        expect(screen.getByText('AI Draft Reply')).toBeInTheDocument()
        expect(screen.getByText('Here is a suggested reply...')).toBeInTheDocument()
        expect(screen.getByText('Confidence: 0.85')).toBeInTheDocument()
      })
    })

    it('should show assignment section for agents', async () => {
      vi.spyOn(require('../store/authContext.jsx'), 'useAuth').mockReturnValue({
        user: { role: 'agent' }
      })
      
      renderWithProviders(<TicketDetail />)
      
      await waitFor(() => {
        expect(screen.getByText('Assign Ticket')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('Enter assignee email (e.g., user@example.com)')).toBeInTheDocument()
      })
    })

    it('should allow agents to send replies', async () => {
      vi.spyOn(require('../store/authContext.jsx'), 'useAuth').mockReturnValue({
        user: { role: 'agent' }
      })
      
      api.post.mockResolvedValue({ data: { ok: true } })
      
      renderWithProviders(<TicketDetail />)
      
      await waitFor(() => {
        const replyTextarea = screen.getByLabelText('Reply Editor')
        fireEvent.change(replyTextarea, {
          target: { value: 'This is my reply' }
        })
        
        const sendButton = screen.getByText('Send')
        fireEvent.click(sendButton)
      })
      
      await waitFor(() => {
        expect(api.post).toHaveBeenCalledWith('/tickets/ticket-123/reply', {
          message: 'This is my reply'
        })
      })
    })
  })
})
