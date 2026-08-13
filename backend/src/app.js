import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import apiRouter from './routes/index.js'
import corsOptions from './config/corsOptions.js'
import requestLogger from './middleware/requestLogger.js'
import { validateQuery } from './middleware/validateQuery.js'
import { notFound } from './middleware/notFound.js'
import { errorHandler } from './middleware/errorHandler.js'
import config from './config/env.js'
import logger from './utils/logger.js'

const app = express()

// ════════════════════════════════════════════════════════════════
// MIDDLEWARE STACK — Order matters. Read top-to-bottom.
// ════════════════════════════════════════════════════════════════

// ── 1. Security headers (Helmet) ──────────────────────────────────
// Must be first — sets protective HTTP headers on every response
app.use(
  helmet({
    // Allow Google Fonts and CDN resources for the frontend (in dev)
    contentSecurityPolicy: config.isProd
      ? undefined   // Use Helmet's strict default in production
      : false,      // Disable CSP in development (Vite HMR compatibility)

    // Cross-Origin policies
    crossOriginEmbedderPolicy: false,  // Required for some browser features
  })
)

// ── 2. CORS ───────────────────────────────────────────────────────
// Uses centralized corsOptions — reads allowed origins from env
app.use(cors(corsOptions))

// ── 3. Gzip compression ───────────────────────────────────────────
// Compress responses > 1kb. Reduces bandwidth significantly for
// large JSON payloads (legal rights, schemes, etc.)
app.use(
  compression({
    level:     6,     // Compression level (0=none, 9=max). 6 is balanced.
    threshold: 1024,  // Only compress responses larger than 1kb
    filter: (req, res) => {
      if (req.headers['x-no-compression']) return false
      return compression.filter(req, res)
    },
  })
)

// ── 4. Body parsing ───────────────────────────────────────────────
app.use(express.json({ limit: '5mb' }))       // Increased to allow large translation payloads
app.use(express.urlencoded({ extended: true, limit: '5mb' }))

// ── 5. HTTP request logging ───────────────────────────────────────
// Morgan piped through Winston — health checks are skipped
app.use(requestLogger)

// ── 6. Query string sanitization ─────────────────────────────────
// Applied globally — protects all endpoints from prototype pollution
// and invalid pagination params before they reach controllers
app.use(validateQuery)

// ── 7. Trust proxy ───────────────────────────────────────────────
// Required when deployed behind a reverse proxy (Nginx, Render, etc.)
// Enables correct req.ip for rate limiting
if (config.isProd) {
  app.set('trust proxy', 1)
}

// ════════════════════════════════════════════════════════════════
// ROUTES
// ════════════════════════════════════════════════════════════════

// ── Root info endpoint ────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    success: true,
    message: 'Voice of Rights API',
    version: '1.0.0',
    docs:    '/api/v1/health',
    timestamp: new Date().toISOString(),
  })
})

// ── API v1 routes ─────────────────────────────────────────────────
app.use('/api/v1', apiRouter)

// ════════════════════════════════════════════════════════════════
// ERROR HANDLING — Must come AFTER all routes
// ════════════════════════════════════════════════════════════════

// ── 404 handler ───────────────────────────────────────────────────
app.use(notFound)

// ── Global error handler ──────────────────────────────────────────
// 4-argument signature required by Express to recognize as error handler
app.use(errorHandler)

logger.debug(`[App] Express app initialized — ENV: ${config.nodeEnv}`)

export default app
