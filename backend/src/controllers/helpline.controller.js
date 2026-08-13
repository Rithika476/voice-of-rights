import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess, sendCreated, sendPaginated, sendNoContent } from '../utils/apiResponse.js'
import * as helplineService from '../services/helpline.service.js'

/**
 * GET /api/v1/helplines
 * Query params: ?search=, ?category=, ?isTollFree=, ?isNational=, ?page=, ?limit=, ?sort=
 */
export const getAll = asyncHandler(async (req, res) => {
  const result = await helplineService.findAllHelplines(req.query)
  return sendPaginated(res, result.data, result.total, result.page, result.limit, 'Helplines retrieved')
})

/**
 * GET /api/v1/helplines/categories
 */
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await helplineService.getCategories()
  return sendSuccess(res, categories, 'Helpline categories retrieved')
})

/**
 * GET /api/v1/helplines/:id
 */
export const getById = asyncHandler(async (req, res) => {
  const helpline = await helplineService.findById(req.params.id)
  return sendSuccess(res, helpline, 'Helpline retrieved')
})

/**
 * POST /api/v1/helplines
 */
export const create = asyncHandler(async (req, res) => {
  const helpline = await helplineService.create(req.body)
  return sendCreated(res, helpline, 'Helpline created')
})

/**
 * PUT /api/v1/helplines/:id
 */
export const update = asyncHandler(async (req, res) => {
  const helpline = await helplineService.update(req.params.id, req.body)
  return sendSuccess(res, helpline, 'Helpline updated')
})

/**
 * DELETE /api/v1/helplines/:id
 */
export const remove = asyncHandler(async (req, res) => {
  if (req.query.hard === 'true') {
    await helplineService.hardDelete(req.params.id)
    return sendNoContent(res)
  }
  const helpline = await helplineService.remove(req.params.id)
  return sendSuccess(res, helpline, 'Helpline deactivated')
})
