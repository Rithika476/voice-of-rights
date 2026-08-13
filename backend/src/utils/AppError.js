/**
 * AppError — Custom operational error class.
 *
 * Distinguishes between:
 *   - Operational errors (AppError): expected, recoverable, logged at warn level
 *     Examples: 404 Not Found, 400 Bad Request, 422 Validation Error
 *
 *   - Programming errors (Error): unexpected bugs that should crash the process
 *     Examples: undefined is not a function, cannot read property of null
 *
 * The global errorHandler checks `err.isOperational` to decide the response.
 *
 * Usage:
 *   throw new AppError('Legal right not found', 404)
 *   throw new AppError('Invalid query parameter', 400, 'INVALID_QUERY')
 */
class AppError extends Error {
  /**
   * @param {string} message    - Human-readable error message (sent to client)
   * @param {number} statusCode - HTTP status code (default: 500)
   * @param {string} code       - Optional machine-readable error code (e.g. 'NOT_FOUND')
   */
  constructor(message, statusCode = 500, code = null) {
    super(message)

    this.name        = 'AppError'
    this.statusCode  = statusCode
    this.code        = code
    this.isOperational = true

    // Capture stack trace (V8 only), excluding AppError constructor frame
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor)
    }
  }

  // ── Factory helpers ────────────────────────────────────────────

  static notFound(resource = 'Resource') {
    return new AppError(`${resource} not found.`, 404, 'NOT_FOUND')
  }

  static badRequest(message = 'Bad request.') {
    return new AppError(message, 400, 'BAD_REQUEST')
  }

  static tooManyRequests(message = 'Too many requests. Please wait before trying again.') {
    return new AppError(message, 429, 'RATE_LIMITED')
  }

  static serviceUnavailable(message = 'Service temporarily unavailable.') {
    return new AppError(message, 503, 'SERVICE_UNAVAILABLE')
  }
}

export default AppError
