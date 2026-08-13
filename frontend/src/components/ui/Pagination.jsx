import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@utils'

/**
 * Pagination — Reusable page navigator.
 *
 * @param {number}   page           Current page (1-indexed)
 * @param {number}   totalPages     Total number of pages
 * @param {boolean}  hasNextPage
 * @param {boolean}  hasPrevPage
 * @param {Function} onPageChange   Called with (newPage: number)
 * @param {number}   siblingCount   Pages shown beside current (default 1)
 */
function Pagination({
  page,
  totalPages,
  hasNextPage,
  hasPrevPage,
  onPageChange,
  siblingCount = 1,
}) {
  if (totalPages <= 1) return null

  // ── Build page number array with ellipsis ──────────────────────
  const buildPages = () => {
    const pages = []
    const leftSibling  = Math.max(page - siblingCount, 1)
    const rightSibling = Math.min(page + siblingCount, totalPages)

    const showLeftDots  = leftSibling > 2
    const showRightDots = rightSibling < totalPages - 1

    pages.push(1)

    if (showLeftDots)  pages.push('...')

    for (let i = leftSibling; i <= rightSibling; i++) {
      if (i !== 1 && i !== totalPages) pages.push(i)
    }

    if (showRightDots) pages.push('...')

    if (totalPages > 1) pages.push(totalPages)

    return [...new Set(pages)]
  }

  const pages = buildPages()

  return (
    <motion.nav
      className="flex items-center justify-center gap-1.5 mt-10"
      aria-label="Pagination"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Prev */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={!hasPrevPage}
        className={cn(
          'flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium',
          'border transition-all duration-200',
          hasPrevPage
            ? 'border-white/15 text-neutral-300 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/10'
            : 'border-white/5 text-neutral-600 cursor-not-allowed'
        )}
        aria-label="Previous page"
      >
        <ChevronLeft size={15} />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {/* Page numbers */}
      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} className="px-2 text-neutral-600 select-none">
            ···
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={cn(
              'min-w-[38px] h-9 rounded-xl text-sm font-medium border transition-all duration-200',
              p === page
                ? 'bg-purple-600 border-purple-500 text-white shadow-glow'
                : 'border-white/15 text-neutral-400 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/10'
            )}
            aria-label={`Page ${p}`}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={!hasNextPage}
        className={cn(
          'flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-medium',
          'border transition-all duration-200',
          hasNextPage
            ? 'border-white/15 text-neutral-300 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/10'
            : 'border-white/5 text-neutral-600 cursor-not-allowed'
        )}
        aria-label="Next page"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={15} />
      </button>
    </motion.nav>
  )
}

export default Pagination
