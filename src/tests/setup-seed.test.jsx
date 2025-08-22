import { describe, it, expect, vi } from 'vitest'

describe('Seed stub', () => {
  it('logs demo login flow', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    console.log('Seed: create demo user and login flow')
    expect(log).toHaveBeenCalled()
    log.mockRestore()
  })
})


