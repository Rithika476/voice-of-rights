/**
 * schemesService.js — API calls for the Government Schemes module.
 * Connects to: GET /api/v1/schemes
 */
import api from './api.js'

const BASE = '/schemes'

export const schemesService = {
  /**
   * Get all schemes with optional filtering, search, and pagination.
   * @param {{ search?, type?, category?, state?, page?, limit?, sort? }} params
   */
  getAll: (params = {}) =>
    api.get(BASE, { params }).then((r) => r.data),

  /**
   * Get a scheme by its URL slug.
   * @param {string} slug
   */
  getBySlug: (slug) =>
    api.get(`${BASE}/slug/${slug}`).then((r) => r.data),

  /**
   * Get a scheme by MongoDB _id.
   * @param {string} id
   */
  getById: (id) =>
    api.get(`${BASE}/${id}`).then((r) => r.data),

  /**
   * Get all distinct scheme categories.
   */
  getCategories: () =>
    api.get(`${BASE}/categories`).then((r) => r.data),

  /**
   * Get all states that have state-specific schemes.
   */
  getStates: () =>
    api.get(`${BASE}/states`).then((r) => r.data),
}

export default schemesService
