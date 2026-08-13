/**
 * asyncHandler — Wraps async Express route handlers.
 *
 * Eliminates try/catch boilerplate in every controller.
 * Any thrown error (including AppError) is forwarded to the
 * global error handler via next().
 *
 * Usage:
 *   router.get('/', asyncHandler(async (req, res) => {
 *     const data = await someService.getData()
 *     sendSuccess(res, data)
 *   }))
 *
 * Throwing inside the handler:
 *   throw new AppError('Not found', 404)
 *   throw AppError.notFound('Legal right')
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next)

export default asyncHandler
