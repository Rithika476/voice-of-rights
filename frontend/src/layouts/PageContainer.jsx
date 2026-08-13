import React from 'react'
import { cn } from '@utils'

/**
 * PageContainer — Responsive max-width wrapper for page content.
 *
 * @param {string} size      - 'sm' | 'md' | 'lg' | 'xl' | 'full'
 * @param {string} spacing   - 'none' | 'sm' | 'md' | 'lg'
 */
function PageContainer({
  children,
  size     = 'xl',
  spacing  = 'md',
  className,
  ...props
}) {
  const sizeMap = {
    sm:   'max-w-2xl',
    md:   'max-w-4xl',
    lg:   'max-w-6xl',
    xl:   'max-w-7xl',
    full: 'max-w-none',
  }

  const spacingMap = {
    none: '',
    sm:   'py-8  sm:py-10',
    md:   'py-12 sm:py-16',
    lg:   'py-16 sm:py-20 lg:py-24',
  }

  return (
    <div
      className={cn(
        sizeMap[size] ?? sizeMap.xl,
        spacingMap[spacing] ?? spacingMap.md,
        'mx-auto px-4 sm:px-6 lg:px-8 w-full',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default PageContainer
