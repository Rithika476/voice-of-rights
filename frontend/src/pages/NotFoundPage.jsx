import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft, Search, Scale, Phone, FileText } from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import Button from '@components/ui/Button'
import { useTranslation } from 'react-i18next'

/**
 * NotFoundPage — 404 Not Found page.
 */
function NotFoundPage() {
  const { t } = useTranslation(['common', 'notFound'])
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen flex items-center">
      {/* Background decor */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px]
                        rounded-full bg-purple-800/10 blur-3xl" />
      </div>

      <PageContainer size="md" spacing="lg">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* 404 number */}
          <div className="mb-6 relative">
            <span className="text-[120px] sm:text-[160px] font-black leading-none
                             bg-gradient-to-r from-purple-700/30 to-blue-700/30
                             bg-clip-text text-transparent select-none">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <Search size={40} className="text-neutral-600" />
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {t('notFound:title', 'Page Not Found')}
          </h1>
          <p className="text-neutral-400 text-lg mb-8 max-w-md mx-auto leading-relaxed">
            {t('notFound:desc', "The page you're looking for doesn't exist or has been moved. Let's get you back on track.")}
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
            <Link to="/">
              <Button variant="primary" size="lg" leftIcon={<Home size={16} />}>
                {t('notFound:goToHome', 'Go to Home')}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="lg"
              leftIcon={<ArrowLeft size={16} />}
              onClick={() => navigate(-1)}
            >
              {t('notFound:goBack', 'Go Back')}
            </Button>
          </div>

          {/* Quick links */}
          <div className="glass-card p-6">
            <p className="text-sm text-neutral-500 mb-4">{t('notFound:exploreSections', 'Or explore these sections:')}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { to: '/legal-rights', label: t('common:legalRights', 'Legal Rights'),  icon: Scale    },
                { to: '/schemes',      label: t('common:govSchemes', 'Schemes'),       icon: FileText },
                { to: '/helplines',    label: t('common:helplines', 'Helplines'),     icon: Phone    },
              ].map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl
                             bg-white/5 hover:bg-white/10 border border-white/10
                             hover:border-purple-500/30 text-sm text-neutral-300
                             hover:text-white transition-all duration-200"
                >
                  <Icon size={14} />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </PageContainer>
    </div>
  )
}

export default NotFoundPage
