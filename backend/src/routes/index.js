import express from 'express'
import { apiRateLimiter } from '../middleware/rateLimiter.js'
import legalRightRoutes  from './legalRight.routes.js'
import schemeRoutes      from './scheme.routes.js'
import helplineRoutes    from './helpline.routes.js'
import faqRoutes         from './faq.routes.js'
import aiRoutes          from './ai.routes.js'
import translationRoutes from './translation.routes.js'
import healthRoutes      from './health.routes.js'
import translateRoutes   from './translate.routes.js'
import chatRoutes        from './chat.routes.js'

const router = express.Router()

// ── Health checks (no rate limiting) ─────────────────────────────
router.use('/health', healthRoutes)

// ── Apply broad API rate limiter to all data routes ───────────────
router.use(apiRateLimiter)

// ── Data routes ───────────────────────────────────────────────────
router.use('/legal-rights',  legalRightRoutes)
router.use('/schemes',       schemeRoutes)
router.use('/helplines',     helplineRoutes)
router.use('/faqs',          faqRoutes)
router.use('/translations',  translationRoutes)
router.use('/translate',     translateRoutes)
router.use('/ai',            aiRoutes)
router.use('/chat',          chatRoutes)

export default router
