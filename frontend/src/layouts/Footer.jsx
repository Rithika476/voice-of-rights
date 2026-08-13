import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Shield, Phone, Scale, FileText, Bot, Info,
  Github, Mail, Heart, ExternalLink
} from 'lucide-react'

// ── Footer link groups ─────────────────────────────────────────────
const QUICK_LINKS = [
  { to: '/legal-rights', key: 'legalRights', icon: Scale    },
  { to: '/schemes',      key: 'schemes',     icon: FileText },
  { to: '/helplines',    key: 'helplines',   icon: Phone    },
  { to: '/ai-assistant', key: 'aiAssistant', icon: Bot      },
  { to: '/about',        key: 'about',       icon: Info     },
]

const EMERGENCY_HELPLINES = [
  { labelKey: 'helplines.womenHelpline', defaultLabel: 'Women Helpline',     number: '181'  },
  { labelKey: 'helplines.nationalEmergency', defaultLabel: 'National Emergency', number: '112'  },
  { labelKey: 'helplines.cyberCrime', defaultLabel: 'Cyber Crime',        number: '1930' },
  { labelKey: 'helplines.childline', defaultLabel: 'CHILDLINE',          number: '1098' },
]

function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-auto border-t border-white/8 bg-neutral-950">
      {/* ── Top gradient bar ───────────────────────────────────── */}
      <div className="h-0.5 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600" />

      {/* ── Main content ──────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center">
                <Shield size={18} className="text-white" />
              </div>
              <span className="text-base font-bold text-white">Voice of Rights</span>
            </Link>
            <p className="text-neutral-500 text-sm leading-relaxed mb-5">
              {t('footer.tagline', 'Empowering women across India with AI-powered access to legal rights, government schemes, and emergency support.')}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="mailto:support@voiceofrights.in"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center
                           text-neutral-500 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={14} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center
                           text-neutral-500 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="GitHub"
              >
                <Github size={14} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('footer.quickLinks', 'Quick Links')}
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ to, key, icon: Icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="flex items-center gap-2 text-sm text-neutral-500
                               hover:text-purple-400 transition-colors duration-200 group"
                  >
                    <Icon size={13} className="text-neutral-600 group-hover:text-purple-500 transition-colors" />
                    {t(`nav.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency helplines */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('nav.helplines', 'Emergency Helplines')}
            </h3>
            <ul className="space-y-2.5">
              {EMERGENCY_HELPLINES.map(({ labelKey, defaultLabel, number }) => (
                <li key={number}>
                  <a
                    href={`tel:${number}`}
                    className="flex items-center justify-between text-sm group"
                  >
                    <span className="text-neutral-500 group-hover:text-neutral-300 transition-colors">
                      {t(labelKey, defaultLabel)}
                    </span>
                    <span className="font-bold text-purple-400 group-hover:text-purple-300 transition-colors ml-2">
                      {number}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/helplines"
              className="inline-flex items-center gap-1 mt-4 text-xs text-purple-500
                         hover:text-purple-400 transition-colors"
            >
              {t('common.viewAll', 'View all helplines')} <ExternalLink size={11} />
            </Link>
          </div>

          {/* Language & Disclaimer */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('home.langTitle', 'Supported Languages')}
            </h3>
            <div className="flex flex-wrap gap-2 mb-5">
              {['English','தமிழ்','हिंदी','తెలుగు','ಕನ್ನಡ','മലയാളം'].map((lang) => (
                <span
                  key={lang}
                  className="px-2 py-1 text-xs bg-white/5 border border-white/10
                             rounded-lg text-neutral-400"
                >
                  {lang}
                </span>
              ))}
            </div>
            <div className="p-3 rounded-xl bg-amber-500/8 border border-amber-500/15">
              <p className="text-xs text-amber-400/80 leading-relaxed">
                {t('footer.disclaimer', 'Voice of Rights provides general information only and does not constitute legal advice.')}
              </p>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ──────────────────────────────────────── */}
        <div className="pt-6 border-t border-white/8 flex flex-col sm:flex-row
                        items-center justify-between gap-3">
          <p className="text-xs text-neutral-600 order-2 sm:order-1">
            © {year} Voice of Rights. {t('footer.rights', 'All rights reserved.')}
          </p>
          <p className="text-xs text-neutral-600 flex items-center gap-1 order-1 sm:order-2">
            {t('footer.madeWith', 'Made with ❤️ for every woman in India')}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
