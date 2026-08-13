import express from 'express'
import * as ctrl from '../controllers/translation.controller.js'

const router = express.Router()

/**
 * Translations REST API
 *
 * POST   /api/v1/translations                                    Upsert translation
 * GET    /api/v1/translations/:contentType/:contentId            All langs for a document
 * GET    /api/v1/translations/:contentType/:contentId/:language  Specific language
 * PATCH  /api/v1/translations/:id/verify                         Mark as verified
 * DELETE /api/v1/translations/:id                                Delete
 */

router.post('/', ctrl.upsert)

router.get('/:contentType/:contentId',           ctrl.getAllForContent)
router.get('/:contentType/:contentId/:language',  ctrl.getTranslation)

router.patch('/:id/verify', ctrl.verify)
router.delete('/:id',       ctrl.remove)

export default router
