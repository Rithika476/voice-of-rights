import React from 'react'
import { motion } from 'framer-motion'
import { Info, Target, Heart, Globe, Shield, Zap, Scale, FileText, PhoneCall, HelpCircle, Bot, Code, Database, Search } from 'lucide-react'
import PageContainer from '@layouts/PageContainer'
import { useTranslation } from 'react-i18next'

function AboutPage() {
  const { t } = useTranslation()

  const VALUES = [
    { icon: Shield, title: t('about.safetyFirst', 'Safety First'),   desc: t('about.safetyFirstDesc', "Every feature is designed with women's safety and dignity as the highest priority."), color: '#DC2626' },
    { icon: Globe,  title: t('about.multilingual', 'Multilingual'),   desc: t('about.multilingualDesc', 'Breaking language barriers so every woman can access information in her mother tongue.'), color: '#2563EB' },
    { icon: Heart,  title: t('about.empowerment', 'Empowerment'),    desc: t('about.empowermentDesc', 'Knowledge is power. We believe informed women can transform communities.'), color: '#DB2777' },
    { icon: Zap,    title: t('about.aiPowered', 'AI-Powered'),     desc: t('about.aiPoweredDesc', 'Using responsible AI grounded in verified legal data — no hallucinations, ever.'), color: '#D97706' },
  ]

  const FEATURES = [
    { icon: Scale, title: t('about.featRights', 'Legal Rights'), desc: t('about.featRightsDesc', 'Simplified explanations of Indian laws and women\'s rights.'), color: '#8B5CF6' },
    { icon: FileText, title: t('about.featSchemes', 'Government Schemes'), desc: t('about.featSchemesDesc', 'Comprehensive database of central and state welfare schemes.'), color: '#3B82F6' },
    { icon: PhoneCall, title: t('about.featHelplines', 'Emergency Helplines'), desc: t('about.featHelplinesDesc', 'Verified 24x7 emergency contacts for immediate assistance.'), color: '#EF4444' },
    { icon: HelpCircle, title: t('about.featFaqs', 'FAQs'), desc: t('about.featFaqsDesc', 'Commonly asked legal and procedural questions answered.'), color: '#10B981' },
  ]

  const TECH_STACK = [
    { name: 'React', icon: Code },
    { name: 'Node.js', icon: Database },
    { name: 'Express', icon: Globe },
    { name: 'MongoDB', icon: Database },
    { name: 'Google Gemini AI', icon: Bot },
    { name: 'Tailwind CSS', icon: Code },
  ]

  const STATS = [
    { label: t('about.statsRights', 'Legal Rights'), value: '500+' },
    { label: t('about.statsSchemes', 'Govt Schemes'), value: '300+' },
    { label: t('about.statsLang', 'Languages'), value: '6' },
    { label: t('about.statsSupport', 'AI Support'), value: '24x7' },
  ]

  return (
    <div className="relative min-h-screen">
      
      {/* Header */}
      <div className="relative py-16 bg-gradient-to-b from-purple-950/20 to-transparent border-b border-white/5">
        <PageContainer size="xl" spacing="none">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex items-center justify-center w-14 h-14
                            rounded-2xl bg-purple-500/15 border border-purple-500/25 mb-5 mx-auto">
              <Info size={26} className="text-purple-400" />
            </div>
            <h1 className="section-title mb-3">{t('about.title', 'About Voice of Rights')}</h1>
            <p className="section-subtitle mx-auto max-w-xl">
              {t('about.subtitle', 'Our mission to empower women across India with knowledge, access, and support.')}
            </p>
          </motion.div>
        </PageContainer>
      </div>

      <PageContainer size="xl" spacing="md">
        
        {/* Mission statement */}
        <motion.div
          className="glass-card p-8 sm:p-12 mb-10 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-gradient-card rounded-2xl -z-0" />
          <div className="relative z-10">
            <Target size={32} className="text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('about.ourMission', 'Our Mission')}</h2>
            <p className="text-neutral-300 text-lg leading-relaxed max-w-2xl mx-auto">
              {t('about.missionDesc', 'Voice of Rights is a multilingual AI-powered web platform designed to empower women, especially those in rural and semi-urban areas, by providing accessible information about their legal rights, government welfare schemes, emergency helplines, and AI-assisted guidance — in 6 Indian languages.')}
            </p>
          </div>
        </motion.div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {VALUES.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 + i * 0.08 }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${color}18`, border: `1px solid ${color}30` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">{title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Platform Features Grid */}
        <motion.div
          className="glass-card p-8 sm:p-12 mb-10 relative overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-gradient-card rounded-2xl -z-0" />
          <div className="relative z-10">
            <div className="text-center mb-10">
              <Search size={32} className="text-blue-400 mx-auto mb-4" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('about.featuresTitle', 'Platform Modules')}</h2>
              <p className="text-neutral-400 max-w-2xl mx-auto">
                {t('about.featuresSubtitle', 'Everything you need in one centralized platform, available in your preferred language.')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
                <div key={title} className="bg-white/5 border border-white/10 p-5 rounded-2xl flex gap-4 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                    <Icon size={24} style={{ color }} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1">{title}</h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* AI Assistant Banner */}
        <motion.div
          className="glass-card p-8 sm:p-12 mb-10 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-purple-900/10 to-blue-900/10 rounded-2xl -z-0" />
          <div className="relative z-10">
            <Bot size={40} className="text-blue-400 mx-auto mb-5" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{t('about.aiTitle', 'Hybrid AI Assistant')}</h2>
            <p className="text-neutral-300 text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              {t('about.aiDesc', 'Experience our state-of-the-art AI Assistant powered by Google Gemini and our verified MongoDB Knowledge Base. Capable of understanding context, remembering conversations, and communicating in 6 languages.')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {[t('about.aiGemini', 'Powered by Gemini AI'), t('about.aiKnowledge', 'MongoDB Knowledge Base'), t('about.aiMemory', 'Contextual Memory')].map((item, i) => (
                <div key={i} className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-200 text-sm flex items-center gap-2">
                  <Bot size={14} /> {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom row: Tech Stack & Impact Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-20">
          
          {/* Tech Stack */}
          <motion.div
            className="glass-card p-8 relative overflow-hidden"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="absolute inset-0 bg-gradient-card rounded-2xl -z-0" />
            <div className="relative z-10">
              <Code size={24} className="text-emerald-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-6">{t('about.techTitle', 'Technology Stack')}</h3>
              <div className="flex flex-wrap gap-3">
                {TECH_STACK.map((tech, i) => (
                  <div key={i} className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-neutral-300 flex items-center gap-2">
                    <tech.icon size={14} className="text-neutral-400" /> {tech.name}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Impact Stats */}
          <motion.div
            className="glass-card p-8 relative overflow-hidden"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="absolute inset-0 bg-gradient-card rounded-2xl -z-0" />
            <div className="relative z-10">
              <Target size={24} className="text-purple-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-6">{t('about.statsTitle', 'Platform Impact')}</h3>
              <div className="grid grid-cols-2 gap-4">
                {STATS.map((stat, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-neutral-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

      </PageContainer>
    </div>
  )
}

export default AboutPage
