import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  ArrowLeft, ChevronRight, ChevronDown,
  CheckCircle2, FileText, AlertCircle, Info,
  ExternalLink, Copy, Check, Printer,
  Bookmark, BookmarkCheck, Phone,
  Building2, Landmark, Scale, List,
  ClipboardList, Globe, Share2, Star,
} from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import Badge from '@components/ui/Badge'
import Button from '@components/ui/Button'
import Spinner from '@components/ui/Spinner'
import ErrorState from '@components/ui/ErrorState'
import { SchemeTypePill } from '@components/schemes/SchemeCard'
import { useSchemeDetail } from '@hooks/useSchemes'
import { useFavorites } from '@hooks/useFavorites'
import { resolveIcon } from '@utils/iconResolver'
import { cn } from '@utils'

// ─────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────

/** DetailSection — consistent card section with coloured icon heading */
function DetailSection({ id, title, icon: Icon, iconColor = '#7C3AED', children, className }) {
  return (
    <motion.section
      id={id}
      className={cn('glass-card p-6 sm:p-7', className)}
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

/** BulletList — numbered or checkmark list for criteria / benefits / docs */
function BulletList({ items = [], variant = 'check', color = '#16A34A' }) {
  if (!items.length) return <p className="text-sm text-neutral-500 italic">Not specified.</p>

  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <motion.li
          key={i}
          className="flex items-start gap-3"
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.28, delay: i * 0.04 }}
        >
          {variant === 'check' && (
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: `${color}20`, border: `1px solid ${color}35` }}
            >
              <CheckCircle2 size={11} style={{ color }} />
            </div>
          )}
          {variant === 'number' && (
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5
                         text-[10px] font-bold"
              style={{
                background: `${color}20`,
                border: `1px solid ${color}35`,
                color,
              }}
            >
              {i + 1}
            </div>
          )}
          {variant === 'dot' && (
            <div
              className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
              style={{ background: color }}
            />
          )}
          <p className="text-sm text-neutral-300 leading-relaxed">{item}</p>
        </motion.li>
      ))}
    </ul>
  )
}

/** FAQItem — accordion item */
function FAQItem({ question, answer }) {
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
            open && 'rotate-180 text-blue-400'
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <p className="text-sm text-neutral-400 leading-relaxed pb-4 pr-6">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** CopyButton — clipboard copy with tick feedback */
function CopyButton({ text, label = 'Copy link' }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* fallback */ }
  }
  return (
    <button
      onClick={handleCopy}
      className={cn(
        'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border',
        'transition-all duration-200',
        copied
          ? 'bg-green-500/12 text-green-400 border-green-500/25'
          : 'bg-white/5 text-neutral-400 border-white/10 hover:text-white hover:border-white/20'
      )}
      aria-label={label}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied!' : label}
    </button>
  )
}

/** printScheme — opens a new window with a print-friendly version */
function printScheme(scheme) {
  const {
    name, type, category, ministry, description,
    eligibility = [], benefits = [], requiredDocuments = [],
    applicationProcess = [], keyFacts = [], officialWebsite,
  } = scheme

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${name} — Voice of Rights</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; font-size: 13px; color: #111; padding: 32px; line-height: 1.6; }
    h1 { font-size: 22px; margin-bottom: 4px; }
    h2 { font-size: 14px; font-weight: 700; margin: 20px 0 8px; border-bottom: 1px solid #ddd; padding-bottom: 4px; }
    .meta { font-size: 12px; color: #555; margin-bottom: 12px; }
    .badge { display: inline-block; background: #e8e0ff; color: #4c1d95; border-radius: 4px; padding: 2px 8px; font-size: 11px; margin-right: 4px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 4px; }
    p { margin-bottom: 8px; }
    a { color: #2563eb; }
    .footer { margin-top: 32px; font-size: 11px; color: #888; border-top: 1px solid #eee; padding-top: 12px; }
    @media print { body { padding: 16px; } }
  </style>
</head>
<body>
  <h1>${name}</h1>
  <div class="meta">
    <span class="badge">${type} Scheme</span>
    <span class="badge">${category}</span>
    ${ministry ? `<span class="badge">${ministry}</span>` : ''}
  </div>
  <p>${description}</p>
  ${eligibility.length ? `<h2>Eligibility Criteria</h2><ul>${eligibility.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
  ${benefits.length ? `<h2>Benefits</h2><ul>${benefits.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
  ${requiredDocuments.length ? `<h2>Required Documents</h2><ul>${requiredDocuments.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
  ${applicationProcess.length ? `<h2>How to Apply</h2><ol style="padding-left:20px">${applicationProcess.map(i => `<li>${i}</li>`).join('')}</ol>` : ''}
  ${keyFacts.length ? `<h2>Key Facts</h2><ul>${keyFacts.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
  ${officialWebsite ? `<h2>Official Website</h2><p><a href="${officialWebsite}">${officialWebsite}</a></p>` : ''}
  <div class="footer">
    Generated by Voice of Rights — voiceofrights.in<br/>
    This document is for informational purposes only. Visit the official website for the latest details.
  </div>
</body>
</html>`

  const win = window.open('', '_blank', 'width=800,height=700')
  if (win) {
    win.document.write(html)
    win.document.close()
    win.focus()
    setTimeout(() => { win.print(); }, 600)
  }
}

// ─────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────

function SchemeDetailPage() {
  const { t } = useTranslation()
  const { id: slug } = useParams()
  const { scheme, loading, error, refetch } = useSchemeDetail(slug)
  const { isFavorite, toggleFavorite } = useFavorites()

  // ── Loading ──────────────────────────────────────────────────
  if (loading) {
    return (
      <PageContainer size="lg" spacing="lg">
        <div className="flex flex-col items-center justify-center py-24">
          <Spinner size="lg" text={t('common.loading', 'Loading scheme details...')} />
        </div>
      </PageContainer>
    )
  }

  // ── Error ────────────────────────────────────────────────────
  if (error) {
    return (
      <PageContainer size="lg" spacing="lg">
        <Link
          to="/schemes"
          className="inline-flex items-center gap-2 text-sm text-neutral-400
                     hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={15} /> {t('schemes.backToList', 'Back to Schemes')}
        </Link>
        <ErrorState title={t('schemes.detailError', 'Could not load scheme')} message={error} onRetry={refetch} />
      </PageContainer>
    )
  }

  if (!scheme) return null

  const {
    _id, name, shortName, description, type, category, state,
    ministry, eligibility = [], benefits = [],
    requiredDocuments = [], applicationProcess = [],
    keyFacts = [], faqs = [], officialWebsite, applyLink,
    icon, color = '#2563EB', updatedAt,
  } = scheme

  const Icon      = resolveIcon(icon)
  const favorited = isFavorite(_id)
  const pageUrl   = window.location.href
  const updatedDate = updatedAt
    ? new Date(updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : null

  const handleShare = async () => {
    try {
      await navigator.share({ title: name, url: pageUrl })
    } catch {
      await navigator.clipboard.writeText(pageUrl)
    }
  }

  return (
    <div className="relative min-h-screen">

      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[450px]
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
            <Link to="/schemes" className="hover:text-blue-400 transition-colors">
              {t('schemes.title', 'Schemes')}
            </Link>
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
              className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background: `${color}18`,
                boxShadow:  `0 0 30px ${color}25`,
                border:     `1px solid ${color}30`,
              }}
            >
              <Icon size={30} style={{ color }} />
            </div>

            <div className="flex-1 min-w-0">
              {/* Badges row */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <SchemeTypePill type={type} size="md" />
                <Badge variant="blue">{category}</Badge>
                {state && <Badge variant="amber">{state}</Badge>}
                {updatedDate && (
                  <span className="text-xs text-neutral-600">Updated {updatedDate}</span>
                )}
              </div>

              {/* Name */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-1">
                {name}
              </h1>

              {/* Short name + ministry */}
              <div className="flex flex-wrap items-center gap-3 mb-3">
                {shortName && (
                  <span className="text-sm text-neutral-500 font-mono">{shortName}</span>
                )}
                {ministry && (
                  <span className="text-sm text-neutral-500 flex items-center gap-1">
                    <Building2 size={12} /> {ministry}
                  </span>
                )}
              </div>

              <p className="text-neutral-400 leading-relaxed">{description}</p>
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
                aria-label={favorited ? 'Remove bookmark' : 'Bookmark scheme'}
              >
                {favorited ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                {favorited ? t('common.saved', 'Saved') : t('common.save', 'Save')}
              </button>

              {/* Share */}
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium
                           border border-white/10 bg-white/5 text-neutral-400
                           hover:text-white hover:border-white/20 transition-all duration-200"
                aria-label="Share this scheme"
              >
                <Share2 size={14} /> {t('common.share', 'Share')}
              </button>

              {/* Print / PDF */}
              <button
                onClick={() => printScheme(scheme)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium
                           border border-white/10 bg-white/5 text-neutral-400
                           hover:text-white hover:border-white/20 transition-all duration-200"
                aria-label="Download / Print as PDF"
              >
                <Printer size={14} /> {t('common.printPdf', 'Print / PDF')}
              </button>
            </div>
          </motion.div>
        </PageContainer>
      </div>

      {/* ══ Detail Content ══════════════════════════════════════ */}
      <PageContainer size="lg" spacing="md">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ── Main column (left 2/3) ─────────────────────── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Eligibility */}
            <DetailSection
              id="eligibility"
              title={t('schemes.eligibility', 'Eligibility Criteria')}
              icon={CheckCircle2}
              iconColor="#16A34A"
            >
              <BulletList items={eligibility} variant="check" color="#16A34A" />
            </DetailSection>

            {/* Benefits */}
            <DetailSection
              id="benefits"
              title={t('schemes.benefits', 'Benefits & What You Get')}
              icon={Star}
              iconColor="#F59E0B"
            >
              <BulletList items={benefits} variant="check" color="#F59E0B" />
            </DetailSection>

            {/* Required Documents */}
            <DetailSection
              id="documents"
              title={t('schemes.documents', 'Required Documents')}
              icon={ClipboardList}
              iconColor="#6366F1"
            >
              <BulletList items={requiredDocuments} variant="dot" color="#6366F1" />
            </DetailSection>

            {/* Application Process */}
            <DetailSection
              id="apply"
              title={t('schemes.howToApply', 'How to Apply — Step by Step')}
              icon={List}
              iconColor={color}
            >
              {applicationProcess.length > 0 ? (
                <div className="space-y-3">
                  {applicationProcess.map((step, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-4"
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.28, delay: i * 0.05 }}
                    >
                      <div
                        className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0
                                   text-xs font-bold mt-0.5"
                        style={{
                          background: `${color}20`,
                          border:     `1px solid ${color}35`,
                          color,
                        }}
                      >
                        {i + 1}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className="text-sm text-neutral-300 leading-relaxed">{step}</p>
                        {i < applicationProcess.length - 1 && (
                          <div
                            className="ml-3 mt-2 h-4 w-px"
                            style={{ background: `${color}25` }}
                          />
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-500 italic">
                  Visit the official website for the application process.
                </p>
              )}

              {/* Apply online CTA */}
              {(applyLink || officialWebsite) && (
                <div className="mt-5 pt-5 border-t border-white/8">
                  <a
                    href={applyLink || officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                               text-sm font-semibold text-white transition-all duration-200
                               hover:opacity-90 hover:-translate-y-0.5 shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)` }}
                  >
                    <ExternalLink size={14} /> {t('schemes.applyOnlineBtn', 'Apply Online / Official Portal')}
                  </a>
                </div>
              )}
            </DetailSection>

            {/* FAQs */}
            {faqs.length > 0 && (
              <DetailSection
                id="faqs"
                title={`${t('schemes.faqs', 'Frequently Asked Questions')} (${faqs.length})`}
                icon={AlertCircle}
                iconColor="#F59E0B"
              >
                {faqs.map((faq, i) => (
                  <FAQItem key={i} question={faq.question} answer={faq.answer} />
                ))}
              </DetailSection>
            )}
          </div>

          {/* ── Sidebar column (right 1/3) ─────────────────── */}
          <div className="space-y-5">

            {/* Key Facts */}
            {keyFacts.length > 0 && (
              <DetailSection
                title={t('schemes.keyFacts', 'Key Facts')}
                icon={Info}
                iconColor="#0891B2"
              >
                <div className="space-y-2">
                  {keyFacts.map((fact, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 p-2.5 rounded-xl
                                 bg-cyan-500/8 border border-cyan-500/15"
                    >
                      <Info size={12} className="text-cyan-400 shrink-0 mt-0.5" />
                      <span className="text-xs text-neutral-300 leading-relaxed">{fact}</span>
                    </div>
                  ))}
                </div>
              </DetailSection>
            )}

            {/* Official Website */}
            {officialWebsite && (
              <motion.div
                className="glass-card p-5"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Globe size={15} className="text-blue-400" />
                  <h3 className="text-sm font-semibold text-white">{t('schemes.officialWebsite', 'Official Website')}</h3>
                </div>
                <p className="text-xs text-neutral-400 truncate mb-3 font-mono">
                  {officialWebsite}
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium
                               text-white border border-white/15 bg-white/8
                               hover:bg-white/15 transition-all duration-200"
                  >
                    <ExternalLink size={12} /> {t('common.openWebsite', 'Open')}
                  </a>
                  <CopyButton text={officialWebsite} label={t('schemes.copyOfficialLink', 'Copy link')} />
                </div>
              </motion.div>
            )}

            {/* Emergency Helplines */}
            <motion.div
              className="p-5 rounded-2xl bg-red-500/8 border border-red-500/20"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
            >
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Phone size={14} className="text-red-400" />
                {t('schemes.needHelp', 'Need Help?')}
              </h3>
              <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                For immediate assistance or to learn more about this scheme:
              </p>
              <div className="space-y-2">
                {[
                  { label: 'Women Helpline',      number: '181'   },
                  { label: 'NALSA Legal Aid',      number: '15100' },
                  { label: 'National Emergency',   number: '112'   },
                ].map(({ label, number }) => (
                  <a
                    key={number}
                    href={`tel:${number}`}
                    className="flex items-center justify-between p-2 rounded-lg
                               bg-white/5 hover:bg-red-500/10 transition-colors group"
                  >
                    <span className="text-xs text-neutral-400 group-hover:text-neutral-200">{label}</span>
                    <span className="text-sm font-bold text-red-400 group-hover:text-red-300">{number}</span>
                  </a>
                ))}
              </div>
              <Link
                to="/helplines"
                className="flex items-center gap-1 mt-3 text-xs text-red-400 hover:text-red-300 transition-colors"
              >
                {t('common.viewAll', 'All helplines')} <ChevronRight size={11} />
              </Link>
            </motion.div>

            {/* Related: Know Your Rights */}
            <motion.div
              className="p-5 rounded-2xl bg-purple-500/8 border border-purple-500/20"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.05 }}
            >
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                <Scale size={14} className="text-purple-400" />
                {t('schemes.knowYourRights', 'Know Your Legal Rights')}
              </h3>
              <p className="text-xs text-neutral-400 mb-3 leading-relaxed">
                Understanding your legal rights strengthens your access to these schemes.
              </p>
              <Link to="/legal-rights">
                <Button variant="outline" size="sm" rightIcon={<ChevronRight size={12} />}>
                  {t('legalRights.title', 'Explore Legal Rights')}
                </Button>
              </Link>
            </motion.div>

            {/* Page actions CTA */}
            <motion.div
              className="glass-card p-5"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.08 }}
            >
              <h3 className="text-sm font-semibold text-white mb-3">{t('schemes.quickActions', 'Quick Actions')}</h3>
              <div className="space-y-2">
                <button
                  onClick={() => toggleFavorite(_id)}
                  className={cn(
                    'w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border',
                    'transition-all duration-200',
                    favorited
                      ? 'bg-amber-500/12 text-amber-300 border-amber-500/25'
                      : 'bg-white/5 text-neutral-400 border-white/10 hover:text-amber-300'
                  )}
                >
                  {favorited ? <BookmarkCheck size={13} /> : <Bookmark size={13} />}
                  {favorited ? t('schemes.savedToBookmarks', 'Saved to Bookmarks') : t('schemes.saveForLater', 'Save for Later')}
                </button>
                <button
                  onClick={() => printScheme(scheme)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium
                             border border-white/10 bg-white/5 text-neutral-400
                             hover:text-white hover:border-white/20 transition-all duration-200"
                >
                  <Printer size={13} /> {t('common.printPdf', 'Download / Print PDF')}
                </button>
                {officialWebsite && (
                  <CopyButton text={officialWebsite} label={t('schemes.copyOfficialLink', 'Copy official link')} />
                )}
                <CopyButton text={pageUrl} label={t('common.copy', 'Copy page link')} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom navigation */}
        <motion.div
          className="flex items-center justify-between mt-8 pt-8 border-t border-white/8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link to="/schemes">
            <Button variant="ghost" size="sm" leftIcon={<ArrowLeft size={14} />}>
              {t('schemes.backToList', 'Back to Schemes')}
            </Button>
          </Link>
          <Link to="/helplines">
            <Button variant="outline" size="sm" rightIcon={<ChevronRight size={14} />}>
              {t('schemes.emergencyHelplines', 'Emergency Helplines')}
            </Button>
          </Link>
        </motion.div>
      </PageContainer>
    </div>
  )
}

export default SchemeDetailPage

