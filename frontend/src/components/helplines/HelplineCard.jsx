import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Phone, Copy, Check, Share2,
  Bookmark, BookmarkCheck, ExternalLink,
  Clock, CheckCircle2, ChevronRight,
} from 'lucide-react'
import Badge from '@components/ui/Badge'
import { resolveIcon } from '@utils/iconResolver'
import { useFavorites } from '@hooks/useFavorites'
import { cn } from '@utils'

// ── Category → badge variant ───────────────────────────────────────
const CAT_VARIANT = {
  Women:          'red',
  Police:         'blue',
  'Cyber Crime':  'purple',
  'Legal Aid':    'green',
  'One Stop Centre': 'amber',
  NGO:            'neutral',
  Child:          'green',
  Other:          'neutral',
}

// ── Tiny copy-number button ────────────────────────────────────────
function CopyNumberBtn({ number, size = 'sm' }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const handleCopy = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(number)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* ignore */ }
  }

  return (
    <button
      onClick={handleCopy}
      className={cn(
        'flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all',
        copied
          ? 'bg-green-500/12 text-green-400 border-green-500/25'
          : 'bg-white/5 text-neutral-400 border-white/10 hover:text-white hover:border-white/20'
      )}
      aria-label="Copy number"
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      {copied ? t('common.copied', 'Copied!') : t('common.copy', 'Copy')}
    </button>
  )
}

/**
 * HelplineCard — Rich card for each helpline in the grid.
 */
function HelplineCard({ helpline, index = 0 }) {
  const { t } = useTranslation()
  const {
    _id, name, number, description, category,
    availability, isTollFree, servicesCovered = [],
    icon, color = '#DC2626',
  } = helpline

  const { isFavorite, toggleFavorite } = useFavorites()
  const Icon     = resolveIcon(icon)
  const favorited = isFavorite(_id)

  const handleFavorite = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(_id)
  }

  const handleShare = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    const text = `${name}: ${number}`
    try {
      await navigator.share({ title: name, text, url: window.location.href })
    } catch {
      await navigator.clipboard.writeText(text)
    }
  }

  const is24x7 = availability?.includes('24')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08, ease: 'easeOut' }}
    >
      <div
        className={cn(
          'glass-card flex flex-col h-full rounded-2xl overflow-hidden',
          'border border-white/8 transition-all duration-300',
          'hover:border-opacity-40 hover:shadow-card-hover'
        )}
        style={{ '--card-color': color }}
      >
        {/* Coloured top stripe */}
        <div className="h-0.5 w-full" style={{ background: color }} />

        <div className="p-5 flex flex-col flex-1">
          {/* Icon + Name + Badges */}
          <div className="flex items-start gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: `${color}18`,
                boxShadow: `0 0 16px ${color}22`,
                border: `1px solid ${color}30`,
              }}
            >
              <Icon size={22} style={{ color }} />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-white leading-tight mb-1 pr-2 line-clamp-2">
                {name}
              </h3>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant={CAT_VARIANT[category] ?? 'neutral'}>{category}</Badge>
                {isTollFree && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px]
                                   font-semibold bg-green-500/12 text-green-400 border border-green-500/20">
                    {t('common.tollFree', 'FREE')}
                  </span>
                )}
                {is24x7 && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px]
                                   font-semibold bg-blue-500/12 text-blue-400 border border-blue-500/20">
                    24×7
                  </span>
                )}
              </div>
            </div>

            {/* Bookmark */}
            <button
              onClick={handleFavorite}
              className={cn(
                'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-all',
                favorited
                  ? 'bg-amber-500/15 text-amber-400 border-amber-500/25'
                  : 'bg-white/5 text-neutral-600 border-white/10 hover:text-amber-400'
              )}
              aria-label={favorited ? 'Remove bookmark' : 'Bookmark helpline'}
            >
              {favorited ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
            </button>
          </div>

          {/* Big phone number */}
          <div className="mb-3">
            <a
              href={`tel:${number}`}
              className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight
                         hover:opacity-80 transition-opacity"
              style={{ color }}
              onClick={(e) => e.stopPropagation()}
            >
              <Phone size={18} style={{ color }} />
              {number}
            </a>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-1.5 mb-3">
            <Clock size={12} className="text-neutral-500" />
            <span className="text-xs text-neutral-400">{availability || '24×7'}</span>
          </div>

          {/* Description */}
          <p className="text-xs text-neutral-400 leading-relaxed mb-3 flex-1 line-clamp-3">
            {description}
          </p>

          {/* Services (top 2) */}
          {servicesCovered.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {servicesCovered.slice(0, 2).map((svc, i) => (
                <span
                  key={i}
                  className="flex items-center gap-0.5 text-[10px] text-neutral-500 px-1.5 py-0.5
                             rounded bg-white/5 border border-white/8"
                >
                  <CheckCircle2 size={9} className="text-green-500" /> {svc}
                </span>
              ))}
              {servicesCovered.length > 2 && (
                <span className="text-[10px] text-neutral-600 px-1.5 py-0.5">
                  +{servicesCovered.length - 2} more
                </span>
              )}
            </div>
          )}

          {/* Action row */}
          <div className="flex flex-wrap items-center gap-2 mt-auto pt-3 border-t border-white/6">
            {/* Call Now CTA */}
            <a
              href={`tel:${number}`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold
                         text-white transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
              style={{ background: color }}
              onClick={(e) => e.stopPropagation()}
              aria-label={`Call ${name}`}
            >
              <Phone size={12} /> {t('helplines.callNow', 'Call Now')}
            </a>

            <CopyNumberBtn number={number} />

            <button
              onClick={handleShare}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium
                         border border-white/10 bg-white/5 text-neutral-400
                         hover:text-white hover:border-white/20 transition-all"
              aria-label="Share this helpline"
            >
              <Share2 size={11} /> {t('common.share', 'Share')}
            </button>

            <Link
              to={`/helplines/${_id}`}
              className="ml-auto flex items-center gap-0.5 text-xs font-medium transition-colors"
              style={{ color }}
              aria-label={`View ${name} details`}
            >
              {t('common.details', 'Details')} <ChevronRight size={12} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default HelplineCard
export { CopyNumberBtn }

