import React from 'react'
import { cn } from '@utils'

/**
 * Badge — Compact label for category/status tagging.
 *
 * @param {string} variant  - purple | blue | green | amber | red | neutral
 * @param {node}   icon     - Optional icon (Lucide, 14px recommended)
 */
function Badge({ children, variant = 'purple', icon, className, ...props }) {
  const variantMap = {
    purple:  'badge-purple',
    blue:    'badge-blue',
    green:   'badge-green',
    amber:   'badge-amber',
    red:     'badge-red',
    neutral: 'badge-neutral',
  }

  return (
    <span
      className={cn(variantMap[variant] ?? 'badge-neutral', className)}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  )
}

export default Badge
