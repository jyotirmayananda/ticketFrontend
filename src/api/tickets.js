import { api } from './client.js'

export const ticketsApi = {
  list: (params) => api.get('/tickets', { params }).then((r) => r.data),
  get: (id) => api.get(`/tickets/${id}`).then((r) => r.data),
  create: (payload) => api.post('/tickets', payload).then((r) => r.data),
  reply: (id, message) => api.post(`/tickets/${id}/reply`, { message }).then((r) => r.data),
}


