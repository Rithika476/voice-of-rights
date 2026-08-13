import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess, sendCreated, sendNoContent } from '../utils/apiResponse.js'
import * as translationService from '../services/translation.service.js'

/**
 * GET /api/v1/translations/:contentType/:contentId/:language
 */
export const getTranslation = asyncHandler(async (req, res) => {
  const { contentType, contentId, language } = req.params
  const translation = await translationService.findTranslation(contentType, contentId, language)
  return sendSuccess(res, translation, 'Translation retrieved')
})

/**
 * GET /api/v1/translations/:contentType/:contentId
 * Get all translations for a content document
 */
export const getAllForContent = asyncHandler(async (req, res) => {
  const { contentType, contentId } = req.params
  const translations = await translationService.findAllForContent(contentType, contentId)
  return sendSuccess(res, translations, 'Translations retrieved')
})

/**
 * POST /api/v1/translations
 * Create or update a translation (upsert)
 */
export const upsert = asyncHandler(async (req, res) => {
  const translation = await translationService.upsertTranslation(req.body)
  return sendCreated(res, translation, 'Translation saved')
})

/**
 * PATCH /api/v1/translations/:id/verify
 */
export const verify = asyncHandler(async (req, res) => {
  const translation = await translationService.verifyTranslation(req.params.id)
  return sendSuccess(res, translation, 'Translation verified')
})

/**
 * DELETE /api/v1/translations/:id
 */
export const remove = asyncHandler(async (req, res) => {
  await translationService.remove(req.params.id)
  return sendNoContent(res)
})
