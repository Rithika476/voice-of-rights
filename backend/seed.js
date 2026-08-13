/**
 * seed.js — Seed runner wrapper inside backend/
 *
 * This file lives inside backend/ so Node's ESM resolver finds node_modules correctly.
 * It imports and runs the seed scripts from database/seeds/.
 *
 * Usage: npm run seed   (from backend/ directory)
 */

import { fileURLToPath } from 'url'
import { dirname, join }  from 'path'
import { config as dotenvConfig } from 'dotenv'

const __dirname = dirname(fileURLToPath(import.meta.url))
dotenvConfig({ path: join(__dirname, '.env') })

import mongoose from 'mongoose'
import config   from './src/config/env.js'
import logger   from './src/utils/logger.js'

import seedLegalRights from '../database/seeds/seedLegalRights.js'
import seedSchemes     from '../database/seeds/seedSchemes.js'
import seedHelplines   from '../database/seeds/seedHelplines.js'
import seedFAQs        from '../database/seeds/seedFAQs.js'

const run = async () => {
  try {
    logger.info(`🔌 Connecting to MongoDB: ${config.mongoUri}`)
    await mongoose.connect(config.mongoUri)
    logger.info('✅ MongoDB connected')

    await seedLegalRights()
    await seedSchemes()
    await seedHelplines()
    await seedFAQs()

    logger.info('')
    logger.info('════════════════════════════════════════════')
    logger.info('  🌱 Database seeding completed successfully!')
    logger.info('════════════════════════════════════════════')
    logger.info('')
  } catch (err) {
    logger.error(`❌ Seeding failed: ${err.message}`)
    process.exit(1)
  } finally {
    await mongoose.disconnect()
    logger.info('📦 MongoDB disconnected.')
    process.exit(0)
  }
}

run()
