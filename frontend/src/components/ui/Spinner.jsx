import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@utils'

/**
 * Spinner — Loading indicator.
 *
 * @param {string}  size       - 'xs' | 'sm' | 'md' | 'lg' | 'xl'
 * @param {string}  color      - Tailwind text color class
 * @param {boolean} fullScreen - Centers in viewport when true
 * @param {string}  text       - Optional label below the spinner
 */
function Spinner({
  size       = 'md',
  color      = 'text-purple-500',
  fullScreen = false,
  text,
  className,
}) {
  const sizeMap = {
    xs: 'h-3 w-3 border',
    sm: 'h-5 w-5 border-2',
    md: 'h-8 w-8 border-2',
    lg: 'h-12 w-12 border-[3px]',
    xl: 'h-16 w-16 border-4',
  }

  const spinner = (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <div
        className={cn(
          'rounded-full border-white/10 animate-spin',
          sizeMap[size] ?? sizeMap.md,
          color.replace('text-', 'border-t-')
        )}
        role="status"
        aria-label="Loading"
      />
      {text && (
        <p className="text-sm text-neutral-400 animate-pulse">{text}</p>
      )}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm z-50
                      flex items-center justify-center">
        {spinner}
      </div>
    )
  }

  return spinner
}

export default Spinner
