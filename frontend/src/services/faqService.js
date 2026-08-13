/**
 * faqService.js — API calls for the FAQ module.
 * Connects to: GET /api/v1/faqs
 */
import api from './api.js'

const BASE = '/faqs'

export const faqService = {
  /**
   * Get all FAQs with optional filtering, search, and pagination.
   * @param {{ search?, category?, tags?, page?, limit?, sort? }} params
   */
  getAll: (params = {}) =>
    api.get(BASE, { params }).then((r) => r.data),

  /**
   * Get a FAQ by MongoDB _id (also increments view count).
   * @param {string} id
   */
  getById: (id) =>
    api.get(`${BASE}/${id}`).then((r) => r.data),

  /**
   * Get all distinct FAQ categories.
   */
  getCategories: () =>
    api.get(`${BASE}/categories`).then((r) => r.data),

  /**
   * Get all distinct FAQ tags.
   */
  getTags: () =>
    api.get(`${BASE}/tags`).then((r) => r.data),
}

export default faqService
