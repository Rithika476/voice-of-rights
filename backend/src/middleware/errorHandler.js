import mongoose from 'mongoose'
import logger from '../utils/logger.js'
import AppError from '../utils/AppError.js'
import config from '../config/env.js'

/**
 * errorHandler — Production-grade global Express error handler.
 *
 * Must be the LAST middleware registered (4-argument signature).
 * Catches everything forwarded via next(err).
 *
 * Error classification:
 *   1. AppError (operational)    → log warn, return structured JSON
 *   2. Mongoose CastError        → 400 Bad Request (invalid ObjectId)
 *   3. Mongoose ValidationError  → 422 Unprocessable Entity
 *   4. Mongoose duplicate key    → 409 Conflict
 *   5. Unknown (programming bug) → log error, return 500
 */

// ── Mongoose error transformers ──────────────────────────────────

const handleCastError = (err) =>
  new AppError(`Invalid value for field "${err.path}": ${err.value}`, 400, 'INVALID_ID')

const handleValidationError = (err) => {
  const messages = Object.values(err.errors).map((e) => e.message)
  return new AppError(`Validation failed: ${messages.join('. ')}`, 422, 'VALIDATION_ERROR')
}

const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue || {})[0] || 'field'
  return new AppError(
    `Duplicate value for "${field}". This value already exists.`,
    409,
    'DUPLICATE_KEY'
  )
}

// ── Main error handler ───────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  let error = err

  // ── Transform known Mongoose errors into AppError ────────────
  if (err instanceof mongoose.Error.CastError)       error = handleCastError(err)
  if (err instanceof mongoose.Error.ValidationError)  error = handleValidationError(err)
  if (err.code === 11000)                             error = handleDuplicateKeyError(err)

  const statusCode = error.statusCode || 500
  const message    = error.message    || 'Internal Server Error'
  const code       = error.code       || null

  // ── Logging ──────────────────────────────────────────────────
  if (statusCode >= 500) {
    logger.error(`[${req.method}] ${req.originalUrl} → ${statusCode}: ${message}`, {
      stack: err.stack,
    })
  } else {
    logger.warn(`[${req.method}] ${req.originalUrl} → ${statusCode}: ${message}`)
  }

  // ── Response ──────────────────────────────────────────────────
  const response = {
    success: false,
    message,
    ...(code && { code }),
  }

  // Include stack trace only in development — never in production
  if (config.isDev && statusCode >= 500) {
    response.stack = err.stack
  }

  return res.status(statusCode).json(response)
}
