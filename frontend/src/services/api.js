import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
})

// Response interceptor — auto redirect to login on 401
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      const adminPath = import.meta.env.VITE_ADMIN_PATH || 'nat-studio'
      if (window.location.pathname.startsWith(`/${adminPath}`) && !window.location.pathname.includes('/login')) {
        window.location.href = `/${adminPath}/login`
      }
    }
    return Promise.reject(err)
  }
)

export default api
