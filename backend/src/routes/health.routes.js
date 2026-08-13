import express from 'express'
import mongoose from 'mongoose'
import os from 'os'
import config from '../config/env.js'

const router = express.Router()

/**
 * GET /api/v1/health
 *
 * Comprehensive health check endpoint.
 * Returns real-time status of the API and all connected services.
 *
 * Used by:
 *   - Developers during local testing
 *   - Monitoring tools in production (Render, UptimeRobot, etc.)
 *   - Load balancers for readiness probes
 *
 * HTTP 200 = healthy
 * HTTP 503 = degraded (one or more services failing)
 */
router.get('/', async (_req, res) => {
  const startTime = process.hrtime.bigint()

  // ── MongoDB status ────────────────────────────────────────────
  const mongoState = mongoose.connection.readyState
  const mongoStateMap = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' }
  const mongoStatus = mongoStateMap[mongoState] || 'unknown'
  const mongoHealthy = mongoState === 1

  // ── Process stats ─────────────────────────────────────────────
  const memUsage   = process.memoryUsage()
  const uptimeSecs = Math.floor(process.uptime())

  // ── Response time ─────────────────────────────────────────────
  const endTime     = process.hrtime.bigint()
  const responseMs  = Number(endTime - startTime) / 1_000_000

  const isHealthy = mongoHealthy
  const status    = isHealthy ? 'healthy' : 'degraded'

  const payload = {
    success: true,
    status,
    timestamp: new Date().toISOString(),
    responseTimeMs: parseFloat(responseMs.toFixed(2)),

    service: {
      name:        'Voice of Rights API',
      version:     '1.0.0',
      environment: config.nodeEnv,
      nodeVersion: process.version,
      uptime:      `${Math.floor(uptimeSecs / 60)}m ${uptimeSecs % 60}s`,
    },

    dependencies: {
      mongodb: {
        status:   mongoStatus,
        healthy:  mongoHealthy,
        host:     mongoHealthy ? mongoose.connection.host : null,
        database: mongoHealthy ? mongoose.connection.name : null,
      },
      aiModule: {
        status:  'not_checked',  // Checked on demand, not at startup
        url:     config.aiModuleUrl,
      },
    },

    system: {
      platform:     os.platform(),
      arch:         os.arch(),
      cpus:         os.cpus().length,
      memoryUsedMB: Math.round(memUsage.heapUsed / 1024 / 1024),
      memoryTotalMB: Math.round(memUsage.heapTotal / 1024 / 1024),
    },
  }

  res.status(isHealthy ? 200 : 503).json(payload)
})

/**
 * GET /api/v1/health/ping
 *
 * Ultra-lightweight liveness check.
 * Returns immediately — no DB checks. Used by load balancers
 * that need a fast "is the process alive?" signal.
 */
router.get('/ping', (_req, res) => {
  res.status(200).json({ success: true, message: 'pong', timestamp: new Date().toISOString() })
})

/**
 * GET /api/v1/health/db
 *
 * MongoDB-specific readiness check.
 * Returns the full Mongoose connection state.
 */
router.get('/db', (_req, res) => {
  const mongoState   = mongoose.connection.readyState
  const stateMap     = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' }
  const mongoStatus  = stateMap[mongoState] || 'unknown'
  const isConnected  = mongoState === 1

  res.status(isConnected ? 200 : 503).json({
    success: isConnected,
    status:  mongoStatus,
    host:    isConnected ? mongoose.connection.host : null,
    database: isConnected ? mongoose.connection.name : null,
    timestamp: new Date().toISOString(),
  })
})

export default router
