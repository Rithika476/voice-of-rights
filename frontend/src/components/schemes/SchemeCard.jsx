import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ChevronRight, Building2, Landmark, Bookmark, BookmarkCheck } from 'lucide-react'
import { resolveIcon } from '@utils/iconResolver'
import Badge from '@components/ui/Badge'
import { truncate, cn } from '@utils'
import { useFavorites } from '@hooks/useFavorites'

/**
 * SchemeTypePill — Central vs State scheme badge.
 */
export function SchemeTypePill({ type, size = 'sm' }) {
  const { t }     = useTranslation()
  const isState   = type === 'State'
  const baseClass = 'inline-flex items-center gap-1 font-medium rounded-full border'
  const sizes     = { sm: 'px-2 py-0.5 text-xs', md: 'px-3 py-1 text-sm' }
  const label     = isState ? t('common.state', 'State') : t('common.central', 'Central')

  return (
    <span
      className={cn(
        baseClass,
        sizes[size],
        isState
          ? 'bg-amber-500/12 text-amber-300 border-amber-500/25'
          : 'bg-blue-500/12 text-blue-300 border-blue-500/25'
      )}
    >
      {isState ? <Landmark size={11} /> : <Building2 size={11} />}
      {label}
    </span>
  )
}

// Category → Badge variant map
const CAT_VARIANT = {
  'Financial Assistance': 'green',
  'Education':            'blue',
  'Health':               'red',
  'Housing':              'amber',
  'Employment':           'purple',
  'Safety & Protection':  'red',
  'Legal Aid':            'green',
  'Social Security':      'neutral',
}

/**
 * SchemeCard — Card component for the schemes grid.
 */
function SchemeCard({ scheme, index = 0 }) {
  const { t } = useTranslation()
  const {
    _id, slug, name, shortName, description,
    category, type, ministry, eligibility = [],
    icon, color = '#2563EB',
  } = scheme

  const { isFavorite, toggleFavorite } = useFavorites()
  const Icon           = resolveIcon(icon)
  const badgeVariant   = CAT_VARIANT[category] ?? 'neutral'
  const favorited      = isFavorite(_id)

  const handleFavorite = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(_id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
      className="h-full"
    >
      <Link
        to={`/schemes/${slug}`}
        className="block group h-full"
        aria-label={`View ${name} scheme details`}
      >
        <div
          className={cn(
            'glass-card h-full p-5 flex flex-col rounded-2xl',
            'border border-white/8 transition-all duration-300',
            'hover:border-blue-500/30 hover:shadow-card-hover hover:-translate-y-1',
          )}
        >
          {/* Icon + Favorite row */}
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0
                         transition-transform duration-300 group-hover:scale-105"
              style={{
                background: `${color}18`,
                boxShadow:  `0 0 14px ${color}20`,
                border:     `1px solid ${color}30`,
              }}
            >
              <Icon size={20} style={{ color }} />
            </div>
            <button
              onClick={handleFavorite}
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200',
                favorited
                  ? 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                  : 'bg-white/5 text-neutral-600 border border-white/10 hover:text-amber-400 hover:border-amber-500/25'
              )}
              title={favorited ? 'Remove bookmark' : 'Bookmark this scheme'}
              aria-label={favorited ? 'Remove bookmark' : 'Bookmark this scheme'}
            >
              {favorited
                ? <BookmarkCheck size={14} />
                : <Bookmark size={14} />}
            </button>
          </div>

          {/* Type + Category badges */}
          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            <SchemeTypePill type={type} />
            <Badge variant={badgeVariant}>{category}</Badge>
          </div>

          {/* Name */}
          <h3 className="text-sm font-semibold text-white mb-1 leading-snug
                         group-hover:text-blue-200 transition-colors duration-200">
            {name}
          </h3>

          {/* Short name tag */}
          {shortName && (
            <p className="text-xs text-neutral-600 mb-2 font-mono">{shortName}</p>
          )}

          {/* Description */}
          <p className="text-xs text-neutral-400 leading-relaxed flex-1 mb-3">
            {truncate(description, 120)}
          </p>

          {/* Ministry */}
          {ministry && (
            <p className="text-[11px] text-neutral-600 mb-3 truncate">
              <Building2 size={10} className="inline mr-1" />
              {ministry}
            </p>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/6">
            <span className="text-[11px] text-neutral-600">
              {eligibility.length > 0 ? `${eligibility.length} eligibility criteria` : 'Open to all'}
            </span>
            <span
              className="flex items-center gap-0.5 text-xs font-medium transition-colors"
              style={{ color }}
            >
              {t('common.details', 'Details')}
              <ChevronRight
                size={12}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default SchemeCard

