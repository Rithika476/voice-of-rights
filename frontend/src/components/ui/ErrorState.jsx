import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import Button from './Button'

/**
 * ErrorState — Displayed when an API call fails.
 *
 * @param {string}   title    - Error title
 * @param {string}   message  - Error description / error.message
 * @param {Function} onRetry  - Retry callback (shows Retry button if provided)
 */
function ErrorState({
  title   = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
}) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20
                      flex items-center justify-center mb-5">
        <AlertTriangle size={28} className="text-red-400" />
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-neutral-400 text-sm max-w-xs leading-relaxed">{message}</p>

      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          className="mt-5"
          leftIcon={<RefreshCw size={14} />}
          onClick={onRetry}
        >
          Try Again
        </Button>
      )}
    </motion.div>
  )
}

export default ErrorState
