import axios from 'axios'
import i18n from '../i18n/index.js'

/**
 * Axios instance — pre-configured for the Voice of Rights backend.
 *
 * - baseURL is read from the Vite env variable (set in .env)
 * - Includes request/response interceptors for centralized error handling
 * - All API service files import from this instance, never from axios directly
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ── Request interceptor ─────────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    // Read current language from i18next
    const lang = i18n.language || 'en'

    // Append ?lang=currentLanguage to every GET request
    // POST, PUT, DELETE remain unchanged
    if (config.method && config.method.toLowerCase() === 'get') {
      config.params = {
        ...config.params,
        lang
      }
    }
    
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor ────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Normalize error message for UI consumption
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred.'
    return Promise.reject(new Error(message))
  }
)

export default api
