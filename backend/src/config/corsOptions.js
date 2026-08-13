import config from './env.js'
import logger from '../utils/logger.js'

/**
 * corsOptions — Shared CORS configuration.
 *
 * Uses the CORS_ORIGINS env var (comma-separated list).
 * Allows requests with no origin (Postman, curl, server-to-server, mobile apps).
 *
 * Methods restricted to GET, POST, OPTIONS as per project requirements.
 * Credentials are disabled — we do not use cookies or session tokens.
 */
const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin header (non-browser clients)
    if (!origin) {
      return callback(null, true)
    }

    if (config.corsOrigins.includes(origin)) {
      return callback(null, true)
    }

    logger.warn(`[CORS] Blocked request from unauthorized origin: ${origin}`)
    return callback(new Error(`CORS policy: origin "${origin}" is not permitted.`))
  },

  methods: ['GET', 'POST', 'OPTIONS'],

  allowedHeaders: [
    'Content-Type',
    'Accept',
    'Accept-Language',
    'X-Requested-With',
  ],

  // Expose no custom headers to the browser
  exposedHeaders: [],

  // No credentials (no cookies, no auth headers forwarded)
  credentials: false,

  // Cache preflight response for 10 minutes
  maxAge: 600,

  // Automatically respond to OPTIONS preflight requests
  preflightContinue: false,
  optionsSuccessStatus: 204,
}

export default corsOptions
