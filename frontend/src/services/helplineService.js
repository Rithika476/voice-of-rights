/**
 * helplinesService.js — API calls for the Emergency Helplines module.
 * Connects to: GET /api/v1/helplines
 */
import api from './api.js'

const BASE = '/helplines'

export const helplinesService = {
  /**
   * Get all helplines with optional filtering and search.
   * @param {{ search?, category?, isTollFree?, isNational?, page?, limit?, sort? }} params
   */
  getAll: (params = {}) =>
    api.get(BASE, { params }).then((r) => r.data),

  /**
   * Get a helpline by MongoDB _id.
   * @param {string} id
   */
  getById: (id) =>
    api.get(`${BASE}/${id}`).then((r) => r.data),

  /**
   * Get all distinct helpline categories.
   */
  getCategories: () =>
    api.get(`${BASE}/categories`).then((r) => r.data),
}

export default helplinesService
