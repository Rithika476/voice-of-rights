import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@utils'

/**
 * Card — Glassmorphism card container with optional hover effect and animation.
 *
 * @param {boolean} hoverable  - Adds lift/glow on hover
 * @param {boolean} gradient   - Uses gradient-surface variant
 * @param {boolean} animate    - Fade-in animation on mount
 * @param {number}  delay      - Animation delay for staggered lists (seconds)
 * @param {string}  padding    - Tailwind padding class (default: 'p-6')
 */
function Card({
  children,
  hoverable = false,
  gradient  = false,
  animate   = false,
  delay     = 0,
  padding   = 'p-6',
  className,
  ...props
}) {
  const classes = cn(
    gradient  ? 'gradient-surface' : 'glass-card',
    hoverable ? 'glass-card-hover' : '',
    padding,
    className
  )

  if (animate) {
    return (
      <motion.div
        className={classes}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay, ease: 'easeOut' }}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card
