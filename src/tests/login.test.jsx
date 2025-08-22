import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../store/authContext.jsx'
import Login from '../pages/Login.jsx'

vi.mock('../api/client.js', () => ({
  api: {
    post: vi.fn((url) => {
      if (url === '/auth/login') return Promise.resolve({ data: { token: 't', user: { email: 'a@b.com', role: 'user' } } })
      return Promise.resolve({ data: {} })
    }),
    setToken: vi.fn(),
    get: vi.fn(() => Promise.resolve({ data: { email: 'a@b.com', role: 'user' } })),
  },
}))

describe('Login', () => {
  it('renders form and validates fields', async () => {
    render(
      <AuthProvider>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </AuthProvider>
    )

    const email = screen.getByLabelText('email')
    const password = screen.getByLabelText('password')
    const button = screen.getByRole('button', { name: /login/i })

    fireEvent.click(button)
    expect(screen.getAllByRole('alert').length).toBeGreaterThan(0)

    fireEvent.change(email, { target: { value: 'user@example.com' } })
    fireEvent.change(password, { target: { value: '123456' } })
    expect(email).toHaveValue('user@example.com')
    expect(password).toHaveValue('123456')
  })
})


