import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@utils'

/**
 * SectionHeader — Section title + subtitle block with optional gradient tag.
 *
 * @param {string} title      - Main heading (h2)
 * @param {string} subtitle   - Supporting text
 * @param {string} tag        - Small badge/pill above the title
 * @param {string} align      - 'left' | 'center'
 * @param {boolean} animate   - Framer Motion entrance
 */
function SectionHeader({
  title,
  subtitle,
  tag,
  align   = 'center',
  animate = true,
  className,
}) {
  const Wrapper = animate ? motion.div : 'div'
  const wrapperProps = animate
    ? {
        initial:    { opacity: 0, y: 20 },
        animate:    { opacity: 1, y: 0 },
        transition: { duration: 0.4, ease: 'easeOut' },
      }
    : {}

  return (
    <Wrapper
      className={cn(
        'mb-10',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
      {...wrapperProps}
    >
      {tag && (
        <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold
                         tracking-wider uppercase rounded-full
                         bg-purple-500/15 text-purple-400 border border-purple-500/25">
          {tag}
        </span>
      )}

      {title && (
        <h2 className="section-title text-balance mb-3">
          {title}
        </h2>
      )}

      {subtitle && (
        <p className={cn(
          'section-subtitle',
          align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
        )}>
          {subtitle}
        </p>
      )}
    </Wrapper>
  )
}

export default SectionHeader
