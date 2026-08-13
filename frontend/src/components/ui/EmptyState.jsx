import React from 'react'
import { motion } from 'framer-motion'
import { SearchX, PackageOpen } from 'lucide-react'
import Button from './Button'

/**
 * EmptyState — Displayed when a list has no results.
 *
 * @param {string}   title      - Primary message
 * @param {string}   message    - Supporting description
 * @param {node}     icon       - Custom icon (default: SearchX)
 * @param {string}   actionLabel - CTA button text
 * @param {Function} onAction    - CTA callback
 */
function EmptyState({
  title       = 'No results found',
  message     = 'Try adjusting your search or filters.',
  icon,
  actionLabel,
  onAction,
}) {
  const Icon = icon || SearchX

  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10
                      flex items-center justify-center mb-5">
        {React.isValidElement(icon)
          ? icon
          : <Icon size={28} className="text-neutral-500" />}
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-neutral-400 text-sm max-w-xs leading-relaxed">{message}</p>

      {actionLabel && onAction && (
        <Button
          variant="outline"
          size="sm"
          className="mt-5"
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      )}
    </motion.div>
  )
}

export default EmptyState
