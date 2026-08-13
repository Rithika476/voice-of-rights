import express from 'express'
import * as ctrl from '../controllers/legalRight.controller.js'

const router = express.Router()

/**
 * Legal Rights REST API
 *
 * GET    /api/v1/legal-rights                    List (search, filter, paginate, sort)
 * GET    /api/v1/legal-rights/categories          All distinct categories
 * GET    /api/v1/legal-rights/slug/:slug          Get by URL slug
 * GET    /api/v1/legal-rights/:id                 Get by MongoDB ID
 * POST   /api/v1/legal-rights                    Create
 * PUT    /api/v1/legal-rights/:id                 Update
 * DELETE /api/v1/legal-rights/:id                 Soft delete (?hard=true for permanent)
 */

// ── Static routes MUST come before :param routes ─────────────────
router.get('/categories',   ctrl.getCategories)
router.get('/slug/:slug',   ctrl.getBySlug)

// ── CRUD ─────────────────────────────────────────────────────────
router
  .route('/')
  .get(ctrl.getAll)
  .post(ctrl.create)

router
  .route('/:id')
  .get(ctrl.getById)
  .put(ctrl.update)
  .delete(ctrl.remove)

export default router
