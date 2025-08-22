import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import TicketCreate from '../pages/tickets/TicketCreate.jsx'

vi.mock('../api/client.js', () => ({
  api: {
    post: vi.fn(() => Promise.resolve({ data: { id: '123' } })),
  },
}))

describe('Ticket Create', () => {
  it('submits successfully', async () => {
    render(
      <MemoryRouter>
        <TicketCreate />
      </MemoryRouter>
    )
    fireEvent.change(screen.getByLabelText('Title', { selector: 'input' }), { target: { value: 'Issue' } })
    fireEvent.change(screen.getByLabelText('Description', { selector: 'textarea' }), { target: { value: 'Details' } })
    fireEvent.click(screen.getByText('Submit'))
    expect(screen.getByText('Create Ticket')).toBeInTheDocument()
  })
})


