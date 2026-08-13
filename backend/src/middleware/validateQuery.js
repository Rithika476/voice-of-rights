import AppError from '../utils/AppError.js'

/**
 * validateQuery — Query parameter sanitization middleware.
 *
 * Guards against:
 *   - Prototype pollution via query keys like __proto__, constructor
 *   - Excessively long query strings
 *   - Numeric params that must be positive integers (page, limit)
 *
 * Applied globally in app.js so all routes benefit automatically.
 */

// Forbidden query parameter keys
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

// Max allowed length for any single query string value
const MAX_QUERY_VALUE_LENGTH = 500

export const validateQuery = (req, _res, next) => {
  const query = req.query

  for (const [key, value] of Object.entries(query)) {
    // ── Prototype pollution guard ────────────────────────────
    if (FORBIDDEN_KEYS.has(key.toLowerCase())) {
      return next(AppError.badRequest(`Query parameter "${key}" is not permitted.`))
    }

    // ── Length guard ─────────────────────────────────────────
    const strValue = String(value)
    if (strValue.length > MAX_QUERY_VALUE_LENGTH) {
      return next(
        AppError.badRequest(`Query parameter "${key}" exceeds maximum allowed length.`)
      )
    }
  }

  // ── Sanitize pagination params ───────────────────────────────
  if (query.page !== undefined) {
    const page = parseInt(query.page, 10)
    if (Number.isNaN(page) || page < 1) {
      return next(AppError.badRequest('"page" must be a positive integer.'))
    }
    req.query.page = page
  }

  if (query.limit !== undefined) {
    const limit = parseInt(query.limit, 10)
    if (Number.isNaN(limit) || limit < 1 || limit > 100) {
      return next(AppError.badRequest('"limit" must be between 1 and 100.'))
    }
    req.query.limit = limit
  }

  next()
}
