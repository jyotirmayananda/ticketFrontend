import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AgentSuggestion } from '../components/AgentSuggestion.jsx'

describe('AgentSuggestion', () => {
  it('renders draft reply', () => {
    render(<AgentSuggestion draft="Hello user" citations={[{ url: 'http://x' }]} confidence={0.77} status="waiting_human" />)
    expect(screen.getByText('AI Draft Reply')).toBeInTheDocument()
    expect(screen.getByText('Hello user')).toBeInTheDocument()
  })
})


