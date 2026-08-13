/**
 * apiClient.js — Centralised Axios instance for the Voice of Rights backend.
 *
 * Re-exports the configured instance from api.js so all code
 * can import from '@services/apiClient' consistently.
 */
import api from './api.js'
export default api
