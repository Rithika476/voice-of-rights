import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Scale, Filter, SlidersHorizontal, X } from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import SearchBar from '@components/ui/SearchBar'
import LegalRightCard from '@components/legal/LegalRightCard'
import Pagination from '@components/ui/Pagination'
import Spinner from '@components/ui/Spinner'
import EmptyState from '@components/ui/EmptyState'
import ErrorState from '@components/ui/ErrorState'
import { useLegalRights } from '@hooks/useLegalRights'
import { cn } from '@utils'

// ── Skeleton card loader ───────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="glass-card p-5 space-y-3 h-48">
      <div className="flex items-start justify-between">
        <div className="skeleton w-11 h-11 rounded-xl" />
        <div className="skeleton w-20 h-5 rounded-full" />
      </div>
      <div className="skeleton h-5 w-3/4 rounded-lg" />
      <div className="skeleton h-3 w-full rounded" />
      <div className="skeleton h-3 w-5/6 rounded" />
      <div className="skeleton h-3 w-4/6 rounded" />
    </div>
  )
}

// ── Category filter chip ───────────────────────────────────────────
function CategoryChip({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all duration-200 whitespace-nowrap',
        active
          ? 'bg-purple-600/30 text-purple-200 border-purple-500/50 shadow-glow'
          : 'bg-white/5 text-neutral-400 border-white/10 hover:text-white hover:border-white/20 hover:bg-white/8'
      )}
    >
      {label}
    </button>
  )
}

/**
 * LegalRightsPage — Full legal rights listing with search, filter, and pagination.
 */
function LegalRightsPage() {
  const { t } = useTranslation()

  const SORT_OPTIONS = [
    { value: 'order',      label: t('legalRights.sortDefault', 'Default Order') },
    { value: 'title',      label: t('legalRights.sortAZ', 'A → Z') },
    { value: '-title',     label: t('legalRights.sortZA', 'Z → A') },
    { value: '-updatedAt', label: t('legalRights.sortRecent', 'Recently Updated') },
  ]

  const {
    rights,
    pagination,
    categories,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    page,
    setPage,
    sort,
    setSort,
    refetch,
  } = useLegalRights()

  const hasActiveFilters = !!search || !!category

  const clearFilters = () => {
    setSearch('')
    setCategory('')
  }

  return (
    <div className="relative min-h-screen">

      {/* ── Background decor ────────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full
                        bg-purple-800/12 blur-[100px]" />
        <div className="absolute top-1/2 right-0 w-72 h-72 rounded-full
                        bg-blue-800/8 blur-[80px]" />
      </div>

      {/* ══ Page Header ══════════════════════════════════════════ */}
      <div className="relative pt-8 pb-10 border-b border-white/6
                      bg-gradient-to-b from-purple-950/20 to-transparent">
        <PageContainer size="xl" spacing="none">
          <motion.div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/25
                            flex items-center justify-center shrink-0">
              <Scale size={22} className="text-purple-400" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-1">
                {t('legalRights.title', 'Legal Rights')}
              </h1>
              <p className="text-neutral-400 text-base">
                {t('legalRights.subtitle', 'Know and understand your rights under Indian law — explained simply.')}
              </p>
            </div>

            {pagination && (
              <div className="sm:ml-auto text-right shrink-0">
                <p className="text-2xl font-bold gradient-text">{pagination.total}</p>
                <p className="text-xs text-neutral-500">{t('legalRights.documented', 'rights documented')}</p>
              </div>
            )}
          </motion.div>
        </PageContainer>
      </div>

      {/* ══ Search & Filters ══════════════════════════════════════ */}
      <PageContainer size="xl" spacing="none">
        <div className="py-6 space-y-4">

          {/* Search row */}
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
              placeholder={t('legalRights.searchPlaceholder', 'Search by keyword, act name, or right...')}
              size="md"
              className="flex-1"
              id="legal-rights-search"
            />

            {/* Sort selector */}
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal size={15} className="text-neutral-500" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="input-base py-2.5 text-sm pr-8 w-auto cursor-pointer"
                aria-label="Sort legal rights"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}
                          className="bg-neutral-900">
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </motion.div>

          {/* Category chips row */}
          <motion.div
            className="flex flex-wrap gap-2 items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.15 }}
          >
            <Filter size={14} className="text-neutral-600 shrink-0" />
            <CategoryChip
              label={t('legalRights.allCategories', 'All Categories')}
              active={category === ''}
              onClick={() => setCategory('')}
            />
            {categories.map((cat) => (
              <CategoryChip
                key={cat}
                label={cat}
                active={category === cat}
                onClick={() => setCategory(cat === category ? '' : cat)}
              />
            ))}

            {/* Clear filters button */}
            <AnimatePresence>
              {hasActiveFilters && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  onClick={clearFilters}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs
                             font-medium text-red-400 border border-red-500/25
                             bg-red-500/8 hover:bg-red-500/15 transition-all duration-200"
                >
                  <X size={11} /> {t('common.clearFilters', 'Clear filters')}
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Active filter indicator */}
          <AnimatePresence>
            {(search || category) && pagination && (
              <motion.p
                className="text-sm text-neutral-500"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                Showing <strong className="text-white">{pagination.total}</strong> result
                {pagination.total !== 1 ? 's' : ''}
                {category && <> in <span className="text-purple-400">{category}</span></>}
                {search && <> matching <span className="text-purple-400">"{search}"</span></>}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </PageContainer>

      {/* ══ Content Grid ═════════════════════════════════════════ */}
      <PageContainer size="xl" spacing="none">
        <div className="pb-16">

          {/* Loading state */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 9 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <ErrorState
              title={t('legalRights.loadingError', 'Could not load legal rights')}
              message={error}
              onRetry={refetch}
            />
          )}

          {/* Empty state */}
          {!loading && !error && rights.length === 0 && (
            <EmptyState
              title={t('legalRights.noRightsTitle', 'No legal rights found')}
              message={
                hasActiveFilters
                  ? t('legalRights.noRightsMsg', 'No rights match your search. Try different keywords or clear filters.')
                  : t('legalRights.noRightsMsg', 'No legal rights are available at the moment.')
              }
              actionLabel={hasActiveFilters ? t('common.clearFilters', 'Clear Filters') : undefined}
              onAction={hasActiveFilters ? clearFilters : undefined}
            />
          )}

          {/* Rights grid */}
          {!loading && !error && rights.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rights.map((right, i) => (
                <LegalRightCard key={right._id} right={right} index={i} />
              ))}
            </div>
          )}

          {/* Pagination */}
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

export default LegalRightsPage

