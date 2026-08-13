import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  FileText, Filter, SlidersHorizontal, X,
  Building2, Landmark, Bookmark, BookmarkCheck
} from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import SearchBar from '@components/ui/SearchBar'
import SchemeCard from '@components/schemes/SchemeCard'
import Pagination from '@components/ui/Pagination'
import Spinner from '@components/ui/Spinner'
import EmptyState from '@components/ui/EmptyState'
import ErrorState from '@components/ui/ErrorState'
import { useSchemes } from '@hooks/useSchemes'
import { useFavorites } from '@hooks/useFavorites'
import { cn } from '@utils'

// ── Skeleton card ──────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="glass-card p-5 space-y-3 h-56">
      <div className="flex items-start justify-between">
        <div className="skeleton w-11 h-11 rounded-xl" />
        <div className="skeleton w-6 h-6 rounded-lg" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton w-16 h-4 rounded-full" />
        <div className="skeleton w-20 h-4 rounded-full" />
      </div>
      <div className="skeleton h-4 w-full rounded-lg" />
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-3/4 rounded" />
      <div className="skeleton h-3 w-1/2 rounded" />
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
          ? 'bg-blue-600/25 text-blue-200 border-blue-500/50'
          : 'bg-white/5 text-neutral-400 border-white/10 hover:text-white hover:border-white/20 hover:bg-white/8'
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {label}
    </button>
  )
}

/**
 * SchemesPage — Full government schemes listing with search, multi-filter, sort, pagination.
 */
function SchemesPage() {
  const { t } = useTranslation()

  const SORT_OPTIONS = [
    { value: 'order',      label: t('schemes.sortDefault', 'Default') },
    { value: 'name',       label: t('schemes.sortAZ', 'A → Z') },
    { value: '-name',      label: t('schemes.sortZA', 'Z → A') },
    { value: '-updatedAt', label: t('schemes.sortRecent', 'Recently Updated') },
  ]

  const {
    schemes, pagination, categories, loading, error,
    search, setSearch, type, setType, category, setCategory,
    page, setPage, sort, setSort, refetch,
  } = useSchemes()

  const { count: favCount } = useFavorites()

  const hasFilters = !!(search || type || category)

  const clearFilters = () => { setSearch(''); setType(''); setCategory('') }

  return (
    <div className="relative min-h-screen">

      {/* Background decor */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full
                        bg-blue-800/12 blur-[100px]" />
        <div className="absolute bottom-1/3 left-0 w-72 h-72 rounded-full
                        bg-purple-800/8 blur-[80px]" />
      </div>

      {/* ══ Page Header ══════════════════════════════════════════ */}
      <div className="relative pt-8 pb-10 border-b border-white/6
                      bg-gradient-to-b from-blue-950/20 to-transparent">
        <PageContainer size="xl" spacing="none">
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-500/25
                            flex items-center justify-center shrink-0">
              <FileText size={22} className="text-blue-400" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-1">
                {t('schemes.title', 'Government Schemes')}
              </h1>
              <p className="text-neutral-400 text-base">
                {t('schemes.subtitle', 'Welfare schemes designed to support and empower women across India.')}
              </p>
            </div>

            <div className="sm:ml-auto flex items-center gap-4 shrink-0">
              {/* Favorites counter */}
              {favCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-1.5 text-sm text-amber-400"
                >
                  <BookmarkCheck size={15} />
                  <span className="font-medium">{favCount} {t('schemes.bookmarked', 'bookmarked')}</span>
                </motion.div>
              )}
              {pagination && (
                <div className="text-right">
                  <p className="text-2xl font-bold gradient-text">{pagination.total}</p>
                  <p className="text-xs text-neutral-500">{t('schemes.available', 'schemes available')}</p>
                </div>
              )}
            </div>
          </motion.div>
        </PageContainer>
      </div>

      {/* ══ Search & Filters ══════════════════════════════════════ */}
      <PageContainer size="xl" spacing="none">
        <div className="py-6 space-y-4">

          {/* Row 1: Search + Sort */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <SearchBar
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch('')}
              placeholder={t('schemes.searchPlaceholder', 'Search schemes by name, ministry, or benefit...')}
              size="md"
              className="flex-1"
              id="schemes-search"
            />
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal size={15} className="text-neutral-500 shrink-0" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input-base py-2.5 text-sm pr-8 w-auto cursor-pointer"
                aria-label="Sort schemes"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value} className="bg-neutral-900">
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Row 2: Type filter (Central / State) */}
          <motion.div
            className="flex flex-wrap items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.15 }}
          >
            <span className="text-xs text-neutral-600 flex items-center gap-1 shrink-0">
              <Building2 size={12} /> {t('schemes.typeLabel', 'Type:')}
            </span>
            <Chip label={t('schemes.allTypes', 'All Types')} active={type === ''} onClick={() => setType('')} />
            <Chip
              label={t('common.central', 'Central')}
              active={type === 'Central'}
              onClick={() => setType(type === 'Central' ? '' : 'Central')}
              icon={<Building2 size={11} />}
            />
            <Chip
              label={t('common.state', 'State')}
              active={type === 'State'}
              onClick={() => setType(type === 'State' ? '' : 'State')}
              icon={<Landmark size={11} />}
            />
          </motion.div>

          {/* Row 3: Category filter */}
          <motion.div
            className="flex flex-wrap items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.18 }}
          >
            <span className="text-xs text-neutral-600 flex items-center gap-1 shrink-0">
              <Filter size={12} /> {t('schemes.categoryLabel', 'Category:')}
            </span>
            <Chip label={t('schemes.allCategories', 'All')} active={category === ''} onClick={() => setCategory('')} />
            {categories.map((cat) => (
              <Chip
                key={cat}
                label={cat}
                active={category === cat}
                onClick={() => setCategory(cat === category ? '' : cat)}
              />
            ))}

            <AnimatePresence>
              {hasFilters && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  onClick={clearFilters}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium
                             text-red-400 border border-red-500/25 bg-red-500/8 hover:bg-red-500/15
                             transition-all duration-200"
                >
                  <X size={11} /> {t('common.clearAll', 'Clear all')}
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Filter result summary */}
          <AnimatePresence>
            {(search || type || category) && pagination && (
              <motion.p
                className="text-sm text-neutral-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Showing <strong className="text-white">{pagination.total}</strong> scheme
                {pagination.total !== 1 ? 's' : ''}
                {type     && <> · <span className="text-blue-400">{type}</span></>}
                {category && <> in <span className="text-blue-400">{category}</span></>}
                {search   && <> matching <span className="text-blue-400">"{search}"</span></>}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </PageContainer>

      {/* ══ Content Grid ═════════════════════════════════════════ */}
      <PageContainer size="xl" spacing="none">
        <div className="pb-16">

          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 9 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {!loading && error && (
            <ErrorState
              title={t('schemes.loadingError', 'Could not load schemes')}
              message={error}
              onRetry={refetch}
            />
          )}

          {!loading && !error && schemes.length === 0 && (
            <EmptyState
              title={t('schemes.noSchemesTitle', 'No schemes found')}
              message={
                hasFilters
                  ? t('schemes.noSchemesMsg', 'No schemes match your search or filters.')
                  : t('schemes.noSchemesMsg', 'No government schemes available at the moment.')
              }
              actionLabel={hasFilters ? t('common.clearFilters', 'Clear Filters') : undefined}
              onAction={hasFilters ? clearFilters : undefined}
            />
          )}

          {!loading && !error && schemes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {schemes.map((scheme, i) => (
                <SchemeCard key={scheme._id} scheme={scheme} index={i} />
              ))}
            </div>
          )}

          {!loading && !error && pagination && (
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              hasNextPage={pagination.hasNextPage}
              hasPrevPage={pagination.hasPrevPage}
              onPageChange={setPage}
            />
          )}
        </div>
      </PageContainer>
    </div>
  )
}

export default SchemesPage

