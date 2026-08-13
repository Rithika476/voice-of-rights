import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess, sendCreated, sendPaginated, sendNoContent } from '../utils/apiResponse.js'
import * as faqService from '../services/faq.service.js'

/**
 * GET /api/v1/faqs
 * Query params: ?search=, ?category=, ?tags=, ?page=, ?limit=, ?sort=
 */
export const getAll = asyncHandler(async (req, res) => {
  const result = await faqService.findAllFAQs(req.query)
  return sendPaginated(res, result.data, result.total, result.page, result.limit, 'FAQs retrieved')
})

/**
 * GET /api/v1/faqs/categories
 */
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await faqService.getCategories()
  return sendSuccess(res, categories, 'FAQ categories retrieved')
})

/**
 * GET /api/v1/faqs/tags
 */
export const getTags = asyncHandler(async (req, res) => {
  const tags = await faqService.getAllTags()
  return sendSuccess(res, tags, 'FAQ tags retrieved')
})

/**
 * GET /api/v1/faqs/:id
 */
export const getById = asyncHandler(async (req, res) => {
  const faq = await faqService.findById(req.params.id)
  // Increment views in background (non-blocking)
  faqService.incrementViews(req.params.id).catch(() => {})
  return sendSuccess(res, faq, 'FAQ retrieved')
})

/**
 * POST /api/v1/faqs
 */
export const create = asyncHandler(async (req, res) => {
  const faq = await faqService.create(req.body)
  return sendCreated(res, faq, 'FAQ created')
})

/**
 * PUT /api/v1/faqs/:id
 */
export const update = asyncHandler(async (req, res) => {
  const faq = await faqService.update(req.params.id, req.body)
  return sendSuccess(res, faq, 'FAQ updated')
})

/**
 * DELETE /api/v1/faqs/:id
 */
export const remove = asyncHandler(async (req, res) => {
  if (req.query.hard === 'true') {
    await faqService.hardDelete(req.params.id)
    return sendNoContent(res)
  }
  const faq = await faqService.remove(req.params.id)
  return sendSuccess(res, faq, 'FAQ deactivated')
})
