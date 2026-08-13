/**
 * database/seeds/index.js — Master seed runner.
 *
 * Run from the BACKEND directory:
 *   node ../database/seeds/index.js
 *
 * Or use the npm script defined in backend/package.json:
 *   npm run seed   (from backend/)
 */

import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { config as dotenvConfig } from 'dotenv'

// Resolve .env from backend/ regardless of where the script is invoked from
const __dirname = dirname(fileURLToPath(import.meta.url))
const envPath   = join(__dirname, '..', '..', 'backend', '.env')
dotenvConfig({ path: envPath })

import mongoose from 'mongoose'
import config from '../../backend/src/config/env.js'
import logger from '../../backend/src/utils/logger.js'

import seedLegalRights from './seedLegalRights.js'
import seedSchemes     from './seedSchemes.js'
import seedHelplines   from './seedHelplines.js'
import seedFAQs        from './seedFAQs.js'

const run = async () => {
  try {
    await mongoose.connect(config.mongoUri)
    logger.info(`✅ Connected to MongoDB: ${config.mongoUri}`)

    await seedLegalRights()
    await seedSchemes()
    await seedHelplines()
    await seedFAQs()

    logger.info('════════════════════════════════════════════')
    logger.info('  🌱 Database seeding completed successfully!')
    logger.info('════════════════════════════════════════════')
  } catch (err) {
    logger.error(`❌ Seeding failed: ${err.message}`)
    if (err.stack) logger.error(err.stack)
    process.exit(1)
  } finally {
    await mongoose.disconnect()
    logger.info('📦 MongoDB disconnected.')
    process.exit(0)
  }
}

run()
