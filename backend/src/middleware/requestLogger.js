import morgan from 'morgan'
import logger from '../utils/logger.js'
import config from '../config/env.js'

/**
 * requestLogger — Configures Morgan HTTP request logging.
 *
 * Development:
 *   - Colored, concise output: METHOD /path STATUS - Xms
 *
 * Production:
 *   - Structured JSON log entries forwarded to Winston
 *   - Skips health check endpoint to avoid log noise
 *
 * The actual log writing is piped through Winston so all logs
 * are managed centrally (same transport, same format).
 */

// ── Winston stream for Morgan ────────────────────────────────────
const winstonStream = {
  write: (message) => {
    // Morgan appends \n — strip it before passing to Winston
    logger.http(message.trimEnd())
  },
}

// ── Skip health check pings ──────────────────────────────────────
const skipHealthCheck = (req) =>
  req.url === '/health' || req.url === '/api/v1/health'

// ── Development format ────────────────────────────────────────────
const devFormat = ':method :url :status :res[content-length] - :response-time ms'

// ── Production format (Apache Combined Log) ──────────────────────
const prodFormat = ':remote-addr - :method :url HTTP/:http-version :status :res[content-length] ":referrer" ":user-agent" - :response-time ms'

const requestLogger = morgan(
  config.isDev ? devFormat : prodFormat,
  {
    stream: winstonStream,
    skip:   skipHealthCheck,
  }
)

export default requestLogger
