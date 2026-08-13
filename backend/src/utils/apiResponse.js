/**
 * apiResponse.js — Standard JSON response envelope builder.
 *
 * Enforces a consistent response contract across every endpoint:
 *
 *   Success:   { success: true,  data: <payload>,  message: <string>             }
 *   Paginated: { success: true,  data: <array>,    message, pagination: {...}    }
 *   Error:     { success: false, message: <string>, code?: <string>              }
 *
 * All controllers import from here — never construct raw res.json() responses.
 */

/**
 * sendSuccess — 2xx response with a data payload.
 *
 * @param {Response} res
 * @param {*}        data        - Response payload (object, array, null)
 * @param {string}   message     - Human-readable success message
 * @param {number}   statusCode  - HTTP status (default: 200)
 */
export const sendSuccess = (res, data, message = 'OK', statusCode = 200) =>
  res.status(statusCode).json({ success: true, message, data })

/**
 * sendCreated — 201 Created response.
 *
 * @param {Response} res
 * @param {*}        data    - The newly created resource
 * @param {string}   message
 */
export const sendCreated = (res, data, message = 'Created successfully') =>
  res.status(201).json({ success: true, message, data })

/**
 * sendPaginated — 200 response with pagination metadata.
 *
 * @param {Response} res
 * @param {Array}    data       - Current page items
 * @param {number}   total      - Total matching documents
 * @param {number}   page       - Current page number (1-indexed)
 * @param {number}   limit      - Items per page
 * @param {string}   message
 */
export const sendPaginated = (res, data, total, page, limit, message = 'OK') =>
  res.status(200).json({
    success: true,
    message,
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages:  Math.ceil(total / limit),
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    },
  })

/**
 * sendError — 4xx/5xx error response.
 *
 * Prefer throwing AppError in controllers — this is for explicit inline errors.
 *
 * @param {Response} res
 * @param {string}   message
 * @param {number}   statusCode
 * @param {string}   code       - Machine-readable error code (optional)
 */
export const sendError = (res, message = 'Internal Server Error', statusCode = 500, code = null) =>
  res.status(statusCode).json({
    success: false,
    message,
    ...(code && { code }),
  })

/**
 * sendNoContent — 204 No Content (for DELETE operations, future use).
 */
export const sendNoContent = (res) => res.status(204).send()
