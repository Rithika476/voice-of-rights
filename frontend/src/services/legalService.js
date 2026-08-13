/**
 * legalRightsService.js — API calls for the Legal Rights module.
 * Connects to: GET /api/v1/legal-rights
 */
import api from './api.js'

const BASE = '/legal-rights'

export const legalRightsService = {
  /**
   * Get all legal rights with optional filtering, search, and pagination.
   * @param {{ search?, category?, language?, page?, limit?, sort? }} params
   */
  getAll: (params = {}) =>
    api.get(BASE, { params }).then((r) => r.data),

  /**
   * Get a single legal right by its URL slug.
   * @param {string} slug
   */
  getBySlug: (slug) =>
    api.get(`${BASE}/slug/${slug}`).then((r) => r.data),

  /**
   * Get a single legal right by MongoDB _id.
   * @param {string} id
   */
  getById: (id) =>
    api.get(`${BASE}/${id}`).then((r) => r.data),

  /**
   * Get all distinct categories from active legal rights.
   */
  getCategories: () =>
    api.get(`${BASE}/categories`).then((r) => r.data),
}

export default legalRightsService
