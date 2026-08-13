/**
 * translationService.js — API calls for the Translation module.
 * Connects to: POST /api/v1/translations, GET /api/v1/translations/:type/:id/:lang
 */
import api from './api.js'

const BASE = '/translations'

export const translationService = {
  /**
   * Get a specific translation for a content document.
   * @param {string} contentType - 'legal_right' | 'scheme' | 'helpline' | 'faq'
   * @param {string} contentId   - MongoDB ObjectId
   * @param {string} language    - Language code: 'ta' | 'hi' | 'te' | 'kn' | 'ml'
   */
  getTranslation: (contentType, contentId, language) =>
    api.get(`${BASE}/${contentType}/${contentId}/${language}`).then((r) => r.data),

  /**
   * Get all available translations for a content document.
   * @param {string} contentType
   * @param {string} contentId
   */
  getAllForContent: (contentType, contentId) =>
    api.get(`${BASE}/${contentType}/${contentId}`).then((r) => r.data),
}

export default translationService
