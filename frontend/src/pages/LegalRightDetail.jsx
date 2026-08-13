import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  ArrowLeft, CheckCircle2, BookOpen, ExternalLink,
  ChevronDown, Phone, Scale, FileText,
  AlertCircle, Info, Gavel, Share2, ChevronRight,
} from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import Badge from '@components/ui/Badge'
import Spinner from '@components/ui/Spinner'
import ErrorState from '@components/ui/ErrorState'
import Button from '@components/ui/Button'
import { useLegalRightDetail } from '@hooks/useLegalRights'
import { resolveIcon } from '@utils/iconResolver'
import { cn } from '@utils'

// ── Section wrapper with consistent heading style ──────────────────
function DetailSection({ title, icon: Icon, iconColor = '#7C3AED', children, className }) {
  return (
    <motion.section
      className={cn('glass-card p-6 sm:p-7', className)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: `${iconColor}18`, border: `1px solid ${iconColor}25` }}
        >
          <Icon size={16} style={{ color: iconColor }} />
        </div>
        <h2 className="text-base font-semibold text-white">{title}</h2>
      </div>
      {children}
    </motion.section>
  )
}

// ── FAQ Accordion item ─────────────────────────────────────────────
function FAQItem({ question, answer, index }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-white/8 last:border-0">
      <button
        className="w-full flex items-start justify-between gap-3 py-4 text-left"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className="text-sm font-medium text-white leading-snug">{question}</span>
        <ChevronDown
          size={16}
          className={cn(
            'shrink-0 text-neutral-500 mt-0.5 transition-transform duration-200',
            open && 'rotate-180 text-purple-400'
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-sm text-neutral-400 leading-relaxed pb-4 pr-6">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Key fact pill ──────────────────────────────────────────────────
function FactPill({ text }) {
  return (
    <div className="flex items-start gap-2.5 p-3 rounded-xl
                    bg-purple-500/8 border border-purple-500/15">
      <Info size={13} className="text-purple-400 shrink-0 mt-0.5" />
      <span className="text-xs text-neutral-300 leading-relaxed">{text}</span>
    </div>
  )
}

// ── Rights provision bullet ────────────────────────────────────────
function RightsBullet({ text, index }) {
  return (
    <motion.div
      className="flex items-start gap-3"
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30
                      flex items-center justify-center shrink-0 mt-0.5">
        <CheckCircle2 size={11} className="text-green-400" />
      </div>
      <p className="text-sm text-neutral-300 leading-relaxed">{text}</p>
    </motion.div>
  )
}

/**
 * LegalRightDetail — Full detail page for a single legal right.
 */
function LegalRightDetail() {
  const { t } = useTranslation()
  const { id: slug } = useParams()
  const { right, loading, error, refetch } = useLegalRightDetail(slug)

  // ── Loading ────────────────────────────────────────────────────
  if (loading) {
    return (
      <PageContainer size="lg" spacing="lg">
        <div className="flex flex-col items-center justify-center py-24">
          <Spinner size="lg" text={t('common.loading', 'Loading legal right...')} />
        </div>
      </PageContainer>
    )
  }

  // ── Error ──────────────────────────────────────────────────────
  if (error) {
    return (
      <PageContainer size="lg" spacing="lg">
        <Link
          to="/legal-rights"
          className="inline-flex items-center gap-2 text-sm text-neutral-400
                     hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={15} /> {t('legalRights.backToList', 'Back to Legal Rights')}
        </Link>
        <ErrorState
          title={t('legalRights.detailError', 'Could not load this legal right')}
          message={error}
          onRetry={refetch}
        />
      </PageContainer>
    )
  }

  if (!right) return null

  const {
    title, category, description, color = '#7C3AED',
    icon, rightsExplained = [], keyFacts = [],
    relatedActs = [], officialResources = [], faqs = [],
    updatedAt,
  } = right

  const Icon = resolveIcon(icon)
  const updatedDate = updatedAt
    ? new Date(updatedAt).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : null

  const handleShare = async () => {
    try {
      await navigator.share({ title, url: window.location.href })
    } catch {
      await navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="relative min-h-screen">

      {/* Background decor */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px]
                     rounded-full blur-[120px] opacity-10"
          style={{ background: color }}
        />
      </div>

      {/* ══ Hero ══════════════════════════════════════════════════ */}
      <div
        className="relative py-10 sm:py-14 border-b border-white/6"
        style={{
          background: `linear-gradient(180deg, ${color}08 0%, transparent 100%)`,
        }}
      >
        <PageContainer size="lg" spacing="none">
          {/* Breadcrumb nav */}
          <motion.div
            className="flex items-center gap-2 text-sm text-neutral-500 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Link to="/legal-rights" className="hover:text-purple-400 transition-colors">
              {t('legalRights.title', 'Legal Rights')}
            </Link>
            <ChevronRight size={13} />
            <span className="text-neutral-300 truncate max-w-[200px] sm:max-w-none">{title}</span>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 items-start"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {/* Icon */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: `${color}18`,
                boxShadow: `0 0 30px ${color}25`,
                border: `1px solid ${color}30`,
              }}
            >
              <Icon size={30} style={{ color }} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="purple">{category}</Badge>
                <Badge variant="green">{t('common.indianLaw', 'Indian Law')}</Badge>
                {updatedDate && (
                  <span className="text-xs text-neutral-600">
                    Updated {updatedDate}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white
                             leading-tight mb-3">
                {title}
              </h1>
              <p className="text-neutral-400 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 shrink-0">
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Share2 size={14} />}
                onClick={handleShare}
                title="Share this page"
              >
                {t('common.share', 'Share')}
              </Button>
            </div>
          </motion.div>
        </PageContainer>
      </div>

      {/* ══ Detail Content ════════════════════════════════════════ */}
      <PageContainer size="lg" spacing="md">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Left/Main column ─────────────────────────────── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Your Rights — the core provisions */}
            {rightsExplained.length > 0 && (
              <DetailSection
                title={t('legalRights.yourRights', 'Your Rights Under This Law')}
                icon={CheckCircle2}
                iconColor="#16A34A"
              >
                <div className="space-y-3">
                  {rightsExplained.map((text, i) => (
                    <RightsBullet key={i} text={text} index={i} />
                  ))}
                </div>
              </DetailSection>
            )}

            {/* FAQs */}
            {faqs.length > 0 && (
              <DetailSection
                title={`${t('legalRights.faqs', 'Frequently Asked Questions')} (${faqs.length})`}
                icon={AlertCircle}
                iconColor="#F59E0B"
              >
                <div>
                  {faqs.map((faq, i) => (
                    <FAQItem
                      key={i}
                      question={faq.question}
                      answer={faq.answer}
                      index={i}
                    />
                  ))}
                </div>
              </DetailSection>
            )}

            {/* Related Acts */}
            {relatedActs.length > 0 && (
              <DetailSection
                title={t('legalRights.relatedActs', 'Related Acts & Laws')}
                icon={Gavel}
                iconColor="#7C3AED"
              >
                <ul className="space-y-2">
                  {relatedActs.map((act, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-neutral-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                      {act}
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}
          </div>

          {/* ── Right/Sidebar column ─────────────────────────── */}
          <div className="space-y-6">

            {/* Key Facts */}
            {keyFacts.length > 0 && (
              <DetailSection
                title={t('legalRights.keyFacts', 'Key Facts')}
                icon={Info}
                iconColor="#0891B2"
              >
                <div className="space-y-2">
                  {keyFacts.map((fact, i) => (
                    <FactPill key={i} text={fact} />
                  ))}
                </div>
              </DetailSection>
            )}

            {/* Official Resources */}
            {officialResources.length > 0 && (
              <DetailSection
                title={t('legalRights.officialResources', 'Official Resources')}
                icon={ExternalLink}
                iconColor="#2563EB"
              >
                <ul className="space-y-2">
                  {officialResources.map((res, i) => (
                    <li key={i}>
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-blue-400
                                   hover:text-blue-300 transition-colors group"
                      >
                        <ExternalLink
                          size={12}
                          className="shrink-0 group-hover:scale-110 transition-transform"
                        />
                        {res.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}

            {/* Emergency help prompt */}
            <motion.div
              className="p-5 rounded-2xl bg-red-500/8 border border-red-500/20"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Phone size={14} className="text-red-400" /> {t('legalRights.needHelp', 'Need Immediate Help?')}
              </h3>
              <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                If you are in danger or need legal assistance right now, reach out to these helplines:
              </p>
              <div className="space-y-2">
                {[
                  { label: 'Women Helpline', number: '181' },
                  { label: 'National Emergency', number: '112' },
                ].map(({ label, number }) => (
                  <a
                    key={number}
                    href={`tel:${number}`}
                    className="flex items-center justify-between p-2 rounded-lg
                               bg-white/5 hover:bg-red-500/10 transition-colors group"
                  >
                    <span className="text-xs text-neutral-400 group-hover:text-neutral-200">
                      {label}
                    </span>
                    <span className="text-sm font-bold text-red-400 group-hover:text-red-300">
                      {number}
                    </span>
                  </a>
                ))}
              </div>
              <Link
                to="/helplines"
                className="flex items-center gap-1 mt-3 text-xs text-red-400
                           hover:text-red-300 transition-colors"
              >
                {t('common.viewAll', 'All helplines')} <ChevronRight size={11} />
              </Link>
            </motion.div>

            {/* Free legal aid box */}
            <motion.div
              className="p-5 rounded-2xl bg-green-500/8 border border-green-500/20"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Scale size={14} className="text-green-400" /> {t('legalRights.freeLegalAid', 'Free Legal Aid')}
              </h3>
              <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                All women are entitled to free legal services under the Legal Services Authorities Act, 1987.
              </p>
              <a
                href="tel:15100"
                className="inline-flex items-center gap-2 text-sm font-bold text-green-400
                           hover:text-green-300 transition-colors"
              >
                <Phone size={13} /> NALSA Helpline: 15100
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom navigation */}
        <motion.div
          className="flex items-center justify-between mt-8 pt-8 border-t border-white/8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          <Link to="/legal-rights">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft size={14} />}
            >
              {t('legalRights.backToList', 'Back to Legal Rights')}
            </Button>
          </Link>
          <Link to="/schemes">
            <Button
              variant="outline"
              size="sm"
              rightIcon={<ChevronRight size={14} />}
            >
              {t('legalRights.exploreSchemes', 'Explore Govt. Schemes')}
            </Button>
          </Link>
        </motion.div>
      </PageContainer>
    </div>
  )
}

export default LegalRightDetail

