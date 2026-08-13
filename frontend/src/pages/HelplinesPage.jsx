import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Phone, Filter, X, Shield, Wifi, AlertTriangle,
} from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import SearchBar from '@components/ui/SearchBar'
import HelplineCard from '@components/helplines/HelplineCard'
import Spinner from '@components/ui/Spinner'
import EmptyState from '@components/ui/EmptyState'
import ErrorState from '@components/ui/ErrorState'
import { useHelplines } from '@hooks/useHelplines'
import { cn } from '@utils'
import { useTranslation } from 'react-i18next'

// ── Skeleton card ──────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="h-0.5 w-full bg-white/10" />
      <div className="p-5 space-y-3">
        <div className="flex items-start gap-3">
          <div className="skeleton w-12 h-12 rounded-2xl shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="skeleton h-4 w-3/4 rounded" />
            <div className="flex gap-1.5">
              <div className="skeleton h-3.5 w-16 rounded-full" />
              <div className="skeleton h-3.5 w-10 rounded-full" />
            </div>
          </div>
        </div>
        <div className="skeleton h-7 w-24 rounded-lg" />
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-5/6 rounded" />
        <div className="skeleton h-3 w-4/6 rounded" />
        <div className="flex gap-2 pt-2 border-t border-white/6">
          <div className="skeleton h-7 w-20 rounded-xl" />
          <div className="skeleton h-7 w-16 rounded-xl" />
          <div className="skeleton h-7 w-14 rounded-xl" />
        </div>
      </div>
    </div>
  )
}

// ── Filter chip ────────────────────────────────────────────────────
function Chip({ label, active, onClick, icon }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium',
        'border transition-all duration-200 whitespace-nowrap',
        active
          ? 'bg-red-600/20 text-red-200 border-red-500/45'
          : 'bg-white/5 text-neutral-400 border-white/10 hover:text-white hover:border-white/20 hover:bg-white/8'
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {label}
    </button>
  )
}

// ── Emergency banner ───────────────────────────────────────────────
function EmergencyBanner() {
  const { t } = useTranslation(['helplines', 'common'])
  return (
    <motion.div
      className="flex items-center gap-3 p-4 rounded-2xl mb-6
                 bg-red-500/10 border border-red-500/25"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/30
                      flex items-center justify-center shrink-0">
        <AlertTriangle size={18} className="text-red-400" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-white mb-0.5">{t('immediateDanger', 'Immediate Danger?')}</p>
        <p className="text-xs text-neutral-400 leading-relaxed">
          {t('ifInDangerCall', 'If you are in immediate danger, call')} <strong className="text-red-400">112</strong> {t('nationalEmergency', '(National Emergency)')} {t('or', 'or')}
          <strong className="text-red-400"> 181</strong> {t('womenHelpline', '(Women Helpline)')} {t('rightNow', 'right now.')}
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-2 shrink-0">
        <a
          href="tel:112"
          className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-red-600
                     hover:bg-red-500 transition-colors text-center"
        >
          📞 112
        </a>
        <a
          href="tel:181"
          className="px-3 py-1.5 rounded-xl text-xs font-bold text-red-400 border border-red-500/30
                     hover:bg-red-500/10 transition-colors text-center"
        >
          📞 181
        </a>
      </div>
    </motion.div>
  )
}

/**
 * HelplinesPage — Helplines listing with search, category, and toll-free filter.
 */
function HelplinesPage() {
  const { t } = useTranslation(['helplines', 'common'])
  const {
    helplines, pagination, categories, loading, error,
    search, setSearch, category, setCategory,
    tollFree, setTollFree, refetch,
  } = useHelplines()

  const hasFilters = !!(search || category || tollFree)
  const clearFilters = () => { setSearch(''); setCategory(''); setTollFree(false) }

  return (
    <div className="relative min-h-screen">

      {/* Background decor */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full
                        bg-red-900/12 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full
                        bg-blue-900/8 blur-[80px]" />
      </div>

      {/* ══ Page Header ══════════════════════════════════════════ */}
      <div className="relative pt-8 pb-10 border-b border-white/6
                      bg-gradient-to-b from-red-950/20 to-transparent">
        <PageContainer size="xl" spacing="none">
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-12 h-12 rounded-2xl bg-red-500/15 border border-red-500/25
                            flex items-center justify-center shrink-0">
              <Phone size={22} className="text-red-400" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-1">
                {t('title', 'Helplines & Support')}
              </h1>
              <p className="text-neutral-400 text-base">
                {t('subtitle', 'Verified emergency helplines — available when you need help most.')}
              </p>
            </div>
            {pagination && (
              <div className="sm:ml-auto text-right shrink-0">
                <p className="text-2xl font-bold gradient-text">{pagination.total}</p>
                <p className="text-xs text-neutral-500">{t('verifiedHelplines', 'verified helplines')}</p>
              </div>
            )}
          </motion.div>
        </PageContainer>
      </div>

      {/* ══ Content ══════════════════════════════════════════════ */}
      <PageContainer size="xl" spacing="none">
        <div className="py-6">

          {/* Emergency banner */}
          <EmergencyBanner />

          {/* Search & Filters */}
          <motion.div
            className="space-y-4 mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            {/* Search */}
            <SearchBar
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch('')}
              placeholder={t('searchPlaceholder', 'Search by name, service, or number...')}
              size="md"
              id="helplines-search"
            />

            {/* Filter chips */}
            <div className="flex flex-wrap items-center gap-2">
              <Filter size={14} className="text-neutral-600 shrink-0" />

              <Chip label={t('common:all', 'All')} active={!category && !tollFree} onClick={clearFilters} />

              {categories.map((cat) => (
                <Chip
                  key={cat}
                  label={t(cat, cat)}
                  active={category === cat}
                  onClick={() => setCategory(cat === category ? '' : cat)}
                />
              ))}

              <Chip
                label={t('tollFreeOnly', 'Toll-Free Only')}
                active={tollFree}
                onClick={() => setTollFree(!tollFree)}
                icon={<Wifi size={11} />}
              />

              <AnimatePresence>
                {hasFilters && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={clearFilters}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium
                               text-red-400 border border-red-500/25 bg-red-500/8
                               hover:bg-red-500/15 transition-all"
                  >
                    <X size={11} /> {t('common:clear', 'Clear')}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Result count */}
            <AnimatePresence>
              {(search || category || tollFree) && pagination && (
                <motion.p
                  className="text-sm text-neutral-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {t('common:showing', 'Showing')} <strong className="text-white">{pagination.total}</strong> {t('helpline', 'helpline')}
                  {pagination.total !== 1 ? t('pluralS', 's') : ''}
                  {category && <> {t('common:in', 'in')} <span className="text-red-400">{t(category, category)}</span></>}
                  {search   && <> {t('common:matching', 'matching')} <span className="text-red-400">"{search}"</span></>}
                  {tollFree && <> · <span className="text-green-400">{t('tollFreeOnlyShort', 'Toll-free only')}</span></>}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* States */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {!loading && error && (
            <ErrorState
              title={t('errorTitle', 'Could not load helplines')}
              message={error}
              onRetry={refetch}
            />
          )}

          {!loading && !error && helplines.length === 0 && (
            <EmptyState
              title={t('emptyTitle', 'No helplines found')}
              message={
                hasFilters
                  ? t('emptyFiltersMsg', 'No helplines match your search. Try different keywords or clear filters.')
                  : t('emptyMsg', 'No helplines available at the moment.')
              }
              actionLabel={hasFilters ? t('common:clearFilters', 'Clear Filters') : undefined}
              onAction={hasFilters ? clearFilters : undefined}
            />
          )}

          {!loading && !error && helplines.length > 0 && (
            <>
              {/* Featured: 112 and 181 prominently */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
                {helplines.map((helpline, i) => (
                  <HelplineCard key={helpline._id} helpline={helpline} index={i} />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Bottom info section */}
        <motion.div
          className="pb-16 grid grid-cols-1 md:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {[
            {
              icon: Shield,
              color: '#7C3AED',
              title: t('infoSafeTitle', 'Your Information is Safe'),
              body: t('infoSafeBody', 'Calls to these helplines are confidential. Your identity and information are protected.'),
            },
            {
              icon: Phone,
              color: '#16A34A',
              title: t('infoFreeTitle', 'Free to Call'),
              body: t('infoFreeBody', 'Most helplines are toll-free, meaning you can call without any charges from any phone.'),
            },
            {
              icon: Wifi,
              color: '#2563EB',
              title: t('info24x7Title', '24×7 Availability'),
              body: t('info24x7Body', 'Emergency numbers like 112 and 181 are available around the clock, every day of the year.'),
            },
          ].map(({ icon: Icon, color, title, body }) => (
            <div
              key={title}
              className="glass-card p-5 rounded-2xl flex items-start gap-3"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${color}18`, border: `1px solid ${color}25` }}
              >
                <Icon size={16} style={{ color }} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </PageContainer>
    </div>
  )
}

export default HelplinesPage
