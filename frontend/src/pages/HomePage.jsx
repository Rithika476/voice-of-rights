import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Scale, FileText, Phone, Bot, ArrowRight,
  Shield, Zap, Globe, ChevronRight
} from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import Button from '@components/ui/Button'

function HomePage() {
  const { t } = useTranslation()

  const FEATURES = [
    {
      icon:     Scale,
      title:    t('home.legalRightsTitle', 'Legal Rights'),
      desc:     t('home.legalRightsDesc', 'Understand your rights under Indian law — explained simply.'),
      to:       '/legal-rights',
      color:    '#7C3AED',
      bgColor:  'rgba(124,58,237,0.12)',
    },
    {
      icon:     FileText,
      title:    t('home.schemesTitle', 'Government Schemes'),
      desc:     t('home.schemesDesc', 'Discover welfare schemes and benefits you are entitled to.'),
      to:       '/schemes',
      color:    '#2563EB',
      bgColor:  'rgba(37,99,235,0.12)',
    },
    {
      icon:     Phone,
      title:    t('home.helplinesTitle', 'Emergency Helplines'),
      desc:     t('home.helplinesDesc', 'Verified helplines available 24×7 when you need help most.'),
      to:       '/helplines',
      color:    '#DC2626',
      bgColor:  'rgba(220,38,38,0.12)',
    },
    {
      icon:     Bot,
      title:    t('home.aiTitle', 'AI Assistant'),
      desc:     t('home.aiDesc', 'Ask questions in your own language and get instant answers.'),
      to:       '/ai-assistant',
      color:    '#059669',
      bgColor:  'rgba(5,150,105,0.12)',
    },
  ]

  const STATS = [
    { label: t('nav.legalRights', 'Legal Rights'), value: '10+' },
    { label: t('nav.schemes', 'Govt. Schemes'), value: '10+' },
    { label: t('common.language', 'Languages'), value: '6' },
    { label: t('nav.helplines', 'Helplines'), value: '5+' },
  ]

  return (
    <div className="relative overflow-hidden">

      {/* ── Background decorative orbs ──────────────────────────── */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full
                        bg-purple-700/20 blur-[120px]" />
        <div className="absolute top-60 -right-40 w-[500px] h-[500px] rounded-full
                        bg-blue-700/15 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full
                        bg-purple-900/10 blur-[100px]" />
        {/* Dot grid */}
        <div className="absolute inset-0 bg-purple-dot opacity-40" />
      </div>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* HERO SECTION                                               */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center">
        <PageContainer size="xl" spacing="lg">
          <div className="max-w-4xl mx-auto text-center">

            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6
                               rounded-full text-sm font-medium
                               bg-purple-500/10 text-purple-300
                               border border-purple-500/20">
                <Zap size={13} className="fill-purple-400 text-purple-400" />
                {t('home.heroBadge', 'AI-Powered · Multilingual · Free')}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
            >
              {t('home.heroTitle', 'Know Your Rights.')}{' '}
              <span className="gradient-text block sm:inline">
                {t('home.heroTitleAccent', 'Access Your Benefits.')}
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {t('home.heroSubtitle', 'Voice of Rights empowers women across India with AI-powered access to legal rights, government schemes, and emergency helplines in 6 Indian languages.')}
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link to="/legal-rights">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight size={16} />}
                >
                  {t('home.ctaExplore', 'Explore Legal Rights')}
                </Button>
              </Link>
              <Link to="/ai-assistant">
                <Button
                  variant="secondary"
                  size="lg"
                  leftIcon={<Bot size={16} />}
                >
                  {t('home.ctaAssistant', 'Talk to AI Assistant')}
                </Button>
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="flex flex-wrap items-center justify-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              {STATS.map(({ label, value }, i) => (
                <div key={label} className="flex items-center gap-3">
                  {i > 0 && <span className="w-px h-6 bg-white/10" />}
                  <div className="text-center">
                    <p className="text-2xl font-bold gradient-text">{value}</p>
                    <p className="text-xs text-neutral-500">{label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </PageContainer>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
          <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
            <motion.div
              className="w-1 h-1.5 rounded-full bg-purple-400"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            />
          </div>
          <p className="text-[10px] text-neutral-600 uppercase tracking-widest">{t('common:scroll', 'Scroll')}</p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* FEATURES SECTION                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="relative py-20 lg:py-28">
        <PageContainer size="xl">

          {/* Section header */}
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold
                             tracking-wider uppercase rounded-full
                             bg-purple-500/15 text-purple-400 border border-purple-500/25">
              {t('common:features', 'Features')}
            </span>
            <h2 className="section-title mb-3">{t('home.featuresTitle', 'Everything You Need')}</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              {t('home.featuresSubtitle', 'One platform for legal awareness, government schemes, and emergency support.')}
            </p>
          </motion.div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map(({ icon: Icon, title, desc, to, color, bgColor }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link to={to} className="block group h-full">
                  <div className="glass-card glass-card-hover h-full p-6 flex flex-col">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5
                                 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: bgColor, boxShadow: `0 0 20px ${color}30` }}
                    >
                      <Icon size={22} style={{ color }} />
                    </div>

                    <h3 className="text-base font-semibold text-white mb-2">{title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed flex-1">{desc}</p>

                    <div className="flex items-center gap-1 mt-5 text-sm font-medium"
                         style={{ color }}>
                      {t('common.learnMore', 'Explore')}
                      <ChevronRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* LANGUAGE SECTION                                           */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="py-16">
        <PageContainer size="xl">
          <motion.div
            className="glass-card p-8 sm:p-12 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-card -z-0 rounded-2xl" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-gradient-brand mx-auto mb-5
                              flex items-center justify-center shadow-glow">
                <Globe size={24} className="text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">{t('home.langTitle', 'Available in 6 Languages')}</h2>
              <p className="text-neutral-400 mb-8 max-w-xl mx-auto">
                {t('home.langSubtitle', 'Breaking language barriers to reach every woman in India.')}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { code: 'en', label: 'English' },
                  { code: 'ta', label: 'தமிழ்' },
                  { code: 'hi', label: 'हिंदी' },
                  { code: 'te', label: 'తెలుగు' },
                  { code: 'kn', label: 'ಕನ್ನಡ' },
                  { code: 'ml', label: 'മലയാളം' },
                ].map(({ code, label }) => (
                  <span
                    key={code}
                    className="px-4 py-2 rounded-xl bg-white/8 border border-white/10
                               text-sm font-medium text-white"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </PageContainer>
      </section>

      {/* ══════════════════════════════════════════════════════════ */}
      {/* CTA SECTION                                                */}
      {/* ══════════════════════════════════════════════════════════ */}
      <section className="py-20">
        <PageContainer size="lg">
          <motion.div
            className="relative rounded-3xl overflow-hidden p-10 sm:p-16 text-center"
            style={{ background: 'linear-gradient(135deg, #4c1d95 0%, #1e3a8a 100%)' }}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full
                            bg-purple-400/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full
                            bg-blue-400/10 blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20
                              mx-auto mb-5 flex items-center justify-center">
                <Shield size={24} className="text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {t('home.ctaTitle', 'Start Your Journey Today')}
              </h2>
              <p className="text-purple-200 mb-8 max-w-xl mx-auto text-lg">
                {t('home.ctaSubtitle', 'Knowledge is power. Know your rights, access your benefits, and build a better future.')}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/legal-rights">
                  <Button
                    variant="primary"
                    size="lg"
                    className="bg-white text-purple-900 hover:bg-white/90 shadow-xl"
                    rightIcon={<ArrowRight size={16} />}
                  >
                    {t('common:getStarted', 'Get Started')}
                  </Button>
                </Link>
                <Link to="/helplines">
                  <Button
                    variant="ghost"
                    size="lg"
                    className="text-white hover:bg-white/10"
                    leftIcon={<Phone size={16} />}
                  >
                    {t('nav.helplines', 'Emergency Helplines')}
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </PageContainer>
      </section>

    </div>
  )
}

export default HomePage

