import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ChevronRight, Scale } from 'lucide-react'
import { resolveIcon } from '@utils/iconResolver'
import Badge from '@components/ui/Badge'
import { truncate, cn } from '@utils'

// ── Badge variant by category ──────────────────────────────────────
const CATEGORY_VARIANT_MAP = {
  'Domestic Violence':  'red',
  'Workplace Rights':   'blue',
  'Property Rights':    'green',
  'Marriage & Divorce': 'purple',
  'Dowry Laws':         'amber',
  'Cyber Safety':       'purple',
  'Sexual Harassment':  'red',
  'Legal Aid':          'green',
  'Reproductive Rights':'blue',
  'Child Protection':   'amber',
}

/**
 * LegalRightCard — Card component for the legal rights list grid.
 *
 * @param {object}  right    - Legal right data object from the API
 * @param {number}  index    - Position in the list (used for stagger animation delay)
 */
function LegalRightCard({ right, index = 0 }) {
  const { t } = useTranslation()
  const {
    slug, title, category, description,
    icon, color = '#7C3AED',
  } = right

  const Icon = resolveIcon(icon)
  const badgeVariant = CATEGORY_VARIANT_MAP[category] ?? 'neutral'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
    >
      <Link
        to={`/legal-rights/${slug}`}
        className="block group h-full"
        aria-label={`Learn about ${title}`}
      >
        <div
          className={cn(
            'glass-card h-full p-5 flex flex-col',
            'border border-white/8 rounded-2xl',
            'transition-all duration-300 cursor-pointer',
            'hover:border-purple-500/30 hover:shadow-card-hover hover:-translate-y-1',
            'focus-within:border-purple-500/40'
          )}
        >
          {/* Icon + Category */}
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0
                         transition-transform duration-300 group-hover:scale-105"
              style={{
                background: `${color}18`,
                boxShadow: `0 0 14px ${color}20`,
                border: `1px solid ${color}30`,
              }}
            >
              <Icon size={20} style={{ color }} />
            </div>
            <Badge variant={badgeVariant}>{category}</Badge>
          </div>

          {/* Title */}
          <h3 className="text-base font-semibold text-white mb-2 leading-snug
                         group-hover:text-purple-200 transition-colors duration-200">
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm text-neutral-400 leading-relaxed flex-1">
            {truncate(description, 130)}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/6">
            <div
              className="flex items-center gap-1 text-xs font-medium transition-colors duration-200"
              style={{ color }}
            >
              {t('legalRights.knowYourRights', 'Know your rights')}
              <ChevronRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </div>
            <span className="text-xs text-neutral-600">
              <Scale size={11} className="inline mr-1" />
              {t('common.indianLaw', 'Indian Law')}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default LegalRightCard

