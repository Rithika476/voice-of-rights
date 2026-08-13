import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone, ArrowLeft, ChevronRight, Copy, Check,
  Share2, ExternalLink, Globe, Mail, Clock,
  CheckCircle2, Shield, Users, AlertTriangle,
  Bookmark, BookmarkCheck, Scale, FileText,
  Wifi, Building2, Info,
} from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import Badge from '@components/ui/Badge'
import Button from '@components/ui/Button'
import Spinner from '@components/ui/Spinner'
import ErrorState from '@components/ui/ErrorState'
import { useHelplineDetail } from '@hooks/useHelplines'
import { useFavorites } from '@hooks/useFavorites'
import { resolveIcon } from '@utils/iconResolver'
import { cn } from '@utils'
import { useTranslation } from 'react-i18next'

// ── Category → badge variant map ──────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────

/** DetailSection — consistent card section */
function DetailSection({ title, icon: Icon, iconColor = '#DC2626', children, className }) {
  return (
    <motion.section
      className={cn('glass-card p-6', className)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: `${iconColor}18`, border: `1px solid ${iconColor}28` }}
        >
          <Icon size={16} style={{ color: iconColor }} />
        </div>
        <h2 className="text-base font-semibold text-white">{title}</h2>
      </div>
      {children}
    </motion.section>
  )
}

/** CopyBtn — clipboard copy with tick feedback */
function CopyBtn({ text, label, className }) {
  const { t } = useTranslation(['helplines', 'common'])
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch { /* ignore */ }
  }
  return (
    <button
      onClick={handleCopy}
      className={cn(
        'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border',
        'transition-all duration-200',
        copied
          ? 'bg-green-500/12 text-green-400 border-green-500/25'
          : 'bg-white/5 text-neutral-400 border-white/10 hover:text-white hover:border-white/20',
        className
      )}
      aria-label={`Copy ${label}`}
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? t('common:copied', 'Copied!') : label}
    </button>
  )
}

/** ServiceBullet — single service badge */
function ServiceBullet({ text, index, color }) {
  return (
    <motion.div
      className="flex items-start gap-3"
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
    >
      <div
        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
        style={{ background: `${color}20`, border: `1px solid ${color}35` }}
      >
        <CheckCircle2 size={11} style={{ color }} />
      </div>
      <p className="text-sm text-neutral-300 leading-relaxed">{text}</p>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────────────────────────

function HelplineDetailPage() {
  const { t } = useTranslation(['helplines', 'common'])
  const { id }   = useParams()
  const { helpline, loading, error, refetch } = useHelplineDetail(id)
  const { isFavorite, toggleFavorite }        = useFavorites()

  // ── Loading ────────────────────────────────────────────────
  if (loading) {
    return (
      <PageContainer size="lg" spacing="lg">
        <div className="flex flex-col items-center justify-center py-24">
          <Spinner size="lg" text={t('loadingDetail', 'Loading helpline details...')} />
        </div>
      </PageContainer>
    )
  }

  // ── Error ──────────────────────────────────────────────────
  if (error) {
    return (
      <PageContainer size="lg" spacing="lg">
        <Link
          to="/helplines"
          className="inline-flex items-center gap-2 text-sm text-neutral-400
                     hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={15} /> {t('backToHelplines', 'Back to Helplines')}
        </Link>
        <ErrorState
          title={t('errorLoadDetail', 'Could not load helpline details')}
          message={error}
          onRetry={refetch}
        />
      </PageContainer>
    )
  }

  if (!helpline) return null

  const {
    _id, name, number, description, category,
    availability, isTollFree, isNational,
    servicesCovered = [], whoCanCall,
    officialWebsite, languageCoverage,
    icon, color = '#DC2626',
  } = helpline

  const Icon      = resolveIcon(icon)
  const favorited = isFavorite(_id)
  const pageUrl   = window.location.href

  const handleShare = async () => {
    const text = `${name}: ${number}`
    try {
      await navigator.share({ title: name, text, url: pageUrl })
    } catch {
      await navigator.clipboard.writeText(text)
    }
  }

  const is24x7 = availability?.includes('24')

  return (
    <div className="relative min-h-screen">

      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px]
                     rounded-full blur-[120px] opacity-10"
          style={{ background: color }}
        />
      </div>

      {/* ══ Hero ════════════════════════════════════════════════ */}
      <div
        className="relative py-10 sm:py-14 border-b border-white/6"
        style={{ background: `linear-gradient(180deg, ${color}08 0%, transparent 100%)` }}
      >
        <PageContainer size="lg" spacing="none">

          {/* Breadcrumb */}
          <motion.div
            className="flex items-center gap-2 text-sm text-neutral-500 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Link to="/helplines" className="hover:text-red-400 transition-colors">{t('helplines', 'Helplines')}</Link>
            <ChevronRight size={13} />
            <span className="text-neutral-300 truncate max-w-xs sm:max-w-none">{name}</span>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 items-start"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {/* Icon */}
            <div
              className="w-18 h-18 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                width: '72px', height: '72px',
                background: `${color}18`,
                boxShadow: `0 0 32px ${color}28`,
                border: `1px solid ${color}32`,
              }}
            >
              <Icon size={32} style={{ color }} />
            </div>

            <div className="flex-1 min-w-0">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant={CAT_VARIANT[category] ?? 'neutral'}>{t(category, category)}</Badge>
                {isTollFree && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs
                                   font-semibold bg-green-500/12 text-green-400 border border-green-500/20">
                    <Wifi size={11} /> {t('tollFreeOnlyShort', 'Toll-Free')}
                  </span>
                )}
                {is24x7 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs
                                   font-semibold bg-blue-500/12 text-blue-400 border border-blue-500/20">
                    <Clock size={11} /> 24×7
                  </span>
                )}
                {isNational && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs
                                   font-semibold bg-purple-500/12 text-purple-400 border border-purple-500/20">
                    <Building2 size={11} /> {t('national', 'National')}
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white
                             leading-tight mb-3">
                {name}
              </h1>
              <p className="text-neutral-400 leading-relaxed mb-4">{description}</p>

              {/* Big call button */}
              <a
                href={`tel:${number}`}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl
                           text-white font-bold text-lg transition-all duration-200
                           hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
                style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)` }}
              >
                <Phone size={20} />
                {number}
              </a>
            </div>

            {/* Action toolbar */}
            <div className="flex sm:flex-col gap-2 shrink-0 flex-wrap">
              {/* Bookmark */}
              <button
                onClick={() => toggleFavorite(_id)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border',
                  'transition-all duration-200',
                  favorited
                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                    : 'bg-white/5 text-neutral-400 border-white/10 hover:text-amber-300 hover:border-amber-500/30'
                )}
              >
                {favorited ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                {favorited ? t('common:saved', 'Saved') : t('common:save', 'Save')}
              </button>

              {/* Share */}
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium
                           border border-white/10 bg-white/5 text-neutral-400
                           hover:text-white hover:border-white/20 transition-all duration-200"
              >
                <Share2 size={14} /> {t('common:share', 'Share')}
              </button>

              {/* Copy number */}
              <CopyBtn text={number} label={t('copyNumber', 'Copy Number')} />
            </div>
          </motion.div>
        </PageContainer>
      </div>

      {/* ══ Detail Content ══════════════════════════════════════ */}
      <PageContainer size="lg" spacing="md">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Main column ──────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Services Covered */}
            {servicesCovered.length > 0 && (
              <DetailSection
                title={t('servicesProvided', 'Services Provided')}
                icon={CheckCircle2}
                iconColor="#16A34A"
              >
                <div className="space-y-3">
                  {servicesCovered.map((svc, i) => (
                    <ServiceBullet key={i} text={svc} index={i} color="#16A34A" />
                  ))}
                </div>
              </DetailSection>
            )}

            {/* Who Should Contact */}
            {whoCanCall && (
              <DetailSection
                title={t('whoShouldContact', 'Who Should Contact This Helpline?')}
                icon={Users}
                iconColor="#7C3AED"
              >
                <div className="p-4 rounded-xl bg-purple-500/8 border border-purple-500/15">
                  <p className="text-sm text-neutral-300 leading-relaxed">{whoCanCall}</p>
                </div>
              </DetailSection>
            )}

            {/* Emergency Instructions */}
            <DetailSection
              title={t('howToUse', 'How to Use This Helpline')}
              icon={AlertTriangle}
              iconColor="#F59E0B"
            >
              <div className="space-y-3">
                {[
                  t('howToUseStep1', 'Call the number directly — no internet connection required.'),
                  t('howToUseStep2', 'State your name, location, and the nature of the problem clearly.'),
                  t('howToUseStep3', 'If you cannot speak freely, press 1 or stay on the line.'),
                  t('howToUseStep4', 'All calls are confidential. Your identity is protected.'),
                  t('howToUseStep5', 'If the line is busy, keep trying or call 112 for national emergency.'),
                ].map((step, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.25, delay: i * 0.05 }}
                  >
                    <div className="w-5 h-5 rounded-full bg-amber-500/20 border border-amber-500/30
                                    flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold text-amber-400">
                      {i + 1}
                    </div>
                    <p className="text-sm text-neutral-300 leading-relaxed">{step}</p>
                  </motion.div>
                ))}
              </div>
            </DetailSection>

            {/* Language & Coverage */}
            <DetailSection
              title={t('availabilityCoverage', 'Availability & Coverage')}
              icon={Info}
              iconColor="#0891B2"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: t('hours', 'Hours'), value: availability || t('24x7', '24×7'), icon: Clock, color: '#0891B2' },
                  { label: t('languages', 'Languages'), value: languageCoverage || t('allIndiaLanguages', 'All India Languages'), icon: Globe, color: '#7C3AED' },
                  { label: t('coverage', 'Coverage'), value: isNational ? t('panIndia', 'Pan India') : t('stateLevel', 'State Level'), icon: Building2, color: '#16A34A' },
                ].map(({ label, value, icon: I, color: c }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center text-center p-3 rounded-xl
                               bg-white/4 border border-white/8"
                  >
                    <I size={16} className="mb-1" style={{ color: c }} />
                    <p className="text-[10px] text-neutral-600 mb-0.5">{label}</p>
                    <p className="text-xs font-medium text-neutral-300">{value}</p>
                  </div>
                ))}
              </div>
            </DetailSection>
          </div>

          {/* ── Sidebar column ───────────────────────────────── */}
          <div className="space-y-5">

            {/* Quick Call Card */}
            <motion.div
              className="p-5 rounded-2xl border"
              style={{
                background: `${color}10`,
                borderColor: `${color}30`,
              }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="text-sm font-semibold text-white mb-1">{t('quickContact', 'Quick Contact')}</h3>
              <p
                className="text-3xl font-extrabold tracking-tight mb-3"
                style={{ color }}
              >
                {number}
              </p>
              <div className="space-y-2">
                <a
                  href={`tel:${number}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
                             text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: color }}
                >
                  <Phone size={15} /> {t('callNow', 'Call Now')}
                </a>
                <CopyBtn
                  text={number}
                  label={t('copyNumber', 'Copy Number')}
                  className="w-full justify-center"
                />
                {officialWebsite && (
                  <a
                    href={officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-xl
                               text-xs font-medium text-neutral-400 border border-white/10
                               bg-white/5 hover:text-white hover:border-white/20 transition-all"
                  >
                    <ExternalLink size={12} /> {t('officialWebsite', 'Official Website')}
                  </a>
                )}
              </div>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              className="glass-card p-5 space-y-3"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05 }}
            >
              <h3 className="text-sm font-semibold text-white">{t('whySafe', 'Why This Number is Safe')}</h3>
              {[
                { icon: Shield,    color: '#7C3AED', text: t('safeGovVerified', 'Government verified helpline') },
                { icon: Wifi,      color: '#16A34A', text: isTollFree ? t('safeTollFree', 'Free to call — no charges') : t('safeStandardRates', 'Standard call rates apply') },
                { icon: Clock,     color: '#0891B2', text: availability || t('safe24Hours', 'Available 24 hours a day') },
                { icon: Users,     color: '#F59E0B', text: t('safeTrainedPros', 'Trained professionals respond') },
              ].map(({ icon: I, color: c, text }) => (
                <div key={text} className="flex items-center gap-2.5">
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${c}18`, border: `1px solid ${c}28` }}
                  >
                    <I size={12} style={{ color: c }} />
                  </div>
                  <span className="text-xs text-neutral-400">{text}</span>
                </div>
              ))}
            </motion.div>

            {/* Related: Legal Rights */}
            <motion.div
              className="p-5 rounded-2xl bg-purple-500/8 border border-purple-500/20"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.08 }}
            >
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Scale size={14} className="text-purple-400" /> {t('knowLegalRights', 'Know Your Legal Rights')}
              </h3>
              <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                {t('knowLegalRightsDesc', 'Understanding your legal rights can help you make the best use of helpline services.')}
              </p>
              <Link to="/legal-rights">
                <Button variant="outline" size="sm" rightIcon={<ChevronRight size={12} />}>
                  {t('legalRightsBtn', 'Legal Rights')}
                </Button>
              </Link>
            </motion.div>

            {/* Related: Schemes */}
            <motion.div
              className="p-5 rounded-2xl bg-blue-500/8 border border-blue-500/20"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.1 }}
            >
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <FileText size={14} className="text-blue-400" /> {t('govSchemes', 'Government Schemes')}
              </h3>
              <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                {t('govSchemesDesc', 'Discover welfare schemes that complement the support offered by this helpline.')}
              </p>
              <Link to="/schemes">
                <Button variant="outline" size="sm" rightIcon={<ChevronRight size={12} />}>
                  {t('viewSchemes', 'View Schemes')}
                </Button>
              </Link>
            </motion.div>

            {/* Disclaimer */}
            <p className="text-[11px] text-neutral-600 leading-relaxed text-center px-2">
              {t('disclaimer', 'Numbers are verified at time of publication. Always confirm the current number from the official government website before calling.')}
            </p>
          </div>
        </div>

        {/* Bottom navigation */}
        <motion.div
          className="flex items-center justify-between mt-8 pt-8 border-t border-white/8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link to="/helplines">
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft size={14} />}>
              {t('allHelplines', 'All Helplines')}
            </Button>
          </Link>
          <Link to="/ai-assistant">
            <Button variant="outline" size="sm" rightIcon={<ChevronRight size={14} />}>
              {t('askAiAssistant', 'Ask AI Assistant')}
            </Button>
          </Link>
        </motion.div>
      </PageContainer>
    </div>
  )
}

export default HelplineDetailPage
