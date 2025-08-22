import axios from 'axios'

const apiBase = import.meta.env.VITE_API_BASE_URL || ''
const instance = axios.create({
  baseURL: apiBase + '/api',
  withCredentials: true,
})

let bearerToken = null

instance.interceptors.request.use((config) => {
  if (bearerToken) {
    config.headers.Authorization = `Bearer ${bearerToken}`
    console.log('Request with token:', bearerToken.substring(0, 20) + '...')
  } else {
    console.log('Request without token')
  }
  return config
})

instance.interceptors.response.use(
  (res) => res,
  (error) => {
    return Promise.reject(error)
  }
)

export const api = {
  setToken: (token) => {
    bearerToken = token
  },
  get: (url, config) => instance.get(url, config),
  post: (url, data, config) => instance.post(url, data, config),
  put: (url, data, config) => instance.put(url, data, config),
  patch: (url, data, config) => instance.patch(url, data, config),
  delete: (url, config) => instance.delete(url, config),
}


