import AppError from '../utils/AppError.js'

/**
 * notFound — 404 handler for unmatched routes.
 *
 * Registered AFTER all valid routes but BEFORE the error handler.
 * Creates an AppError that flows through to the error handler,
 * ensuring consistent response format.
 */
export const notFound = (req, _res, next) => {
  next(AppError.notFound(`Route not found: [${req.method}] ${req.originalUrl}`))
}
