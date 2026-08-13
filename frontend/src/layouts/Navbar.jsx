import React, { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Scale, FileText, Phone, Bot, Info, Home,
  Menu, X, Shield
} from 'lucide-react'
import LanguageSelector from '@components/ui/LanguageSelector'
import { cn } from '@utils'

// ── Nav link definitions (labels injected via hook) ─────────────────
const NAV_ROUTES = [
  { to: '/',             key: 'home',        icon: Home    },
  { to: '/legal-rights', key: 'legalRights', icon: Scale   },
  { to: '/schemes',      key: 'schemes',     icon: FileText},
  { to: '/helplines',    key: 'helplines',   icon: Phone   },
  { to: '/ai-assistant', key: 'aiAssistant', icon: Bot     },
  { to: '/about',        key: 'about',       icon: Info    },
]

// ── Desktop NavLink ────────────────────────────────────────────────
function DesktopNavLink({ to, label }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        cn(
          'relative px-1 py-1 text-sm font-medium transition-colors duration-200',
          isActive
            ? 'text-white'
            : 'text-neutral-400 hover:text-white'
        )
      }
    >
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <motion.span
              layoutId="nav-indicator"
              className="absolute -bottom-1 left-0 right-0 h-0.5
                         bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            />
          )}
        </>
      )}
    </NavLink>
  )
}

// ── Mobile NavLink ─────────────────────────────────────────────────
function MobileNavLink({ to, label, icon: Icon, onClick }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
          isActive
            ? 'bg-purple-500/15 text-white border border-purple-500/25'
            : 'text-neutral-400 hover:text-white hover:bg-white/5'
        )
      }
    >
      <Icon size={18} className="shrink-0" />
      {label}
    </NavLink>
  )
}

// ── Main Navbar ────────────────────────────────────────────────────
function Navbar() {
  const { t }              = useTranslation()
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const location = useLocation()

  // Build translated nav items at render time (re-renders when language changes)
  const NAV_ITEMS = NAV_ROUTES.map((r) => ({ ...r, label: t(`nav.${r.key}`) }))

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [location.pathname])

  // Add glass effect on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-neutral-950/90 backdrop-blur-xl border-b border-white/8 shadow-xl shadow-black/20'
            : 'bg-transparent'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">

            {/* ── Logo ─────────────────────────────────────────── */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              aria-label="Voice of Rights Home"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-brand
                              flex items-center justify-center
                              shadow-glow group-hover:shadow-glow transition-shadow duration-300">
                <Shield size={18} className="text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="text-base font-bold text-white leading-tight block">
                  Voice of Rights
                </span>
                <span className="text-[10px] text-neutral-500 font-medium tracking-wider uppercase leading-none">
                  {t('nav.tagline', 'Know · Access · Empower')}
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav ───────────────────────────────────── */}
            <div className="hidden lg:flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <DesktopNavLink key={item.to} {...item} />
              ))}
            </div>

            {/* ── Right Controls ────────────────────────────────── */}
            <div className="flex items-center gap-2">
              <LanguageSelector variant="full" />

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen((o) => !o)}
                className="lg:hidden flex items-center justify-center w-9 h-9
                           rounded-xl text-neutral-400 hover:text-white
                           hover:bg-white/8 transition-all duration-200"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mobileOpen ? 'close' : 'open'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0,   opacity: 1 }}
                    exit={{    rotate:  90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu ───────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-30 bg-neutral-950/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{    opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="fixed top-16 inset-x-0 z-30 lg:hidden
                         bg-neutral-950/95 backdrop-blur-xl
                         border-b border-white/10 shadow-2xl"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0  }}
              exit={{    opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <MobileNavLink
                    key={item.to}
                    {...item}
                    onClick={() => setMobileOpen(false)}
                  />
                ))}

                {/* Language selector in mobile menu */}
                <div className="pt-3 mt-2 border-t border-white/10">
                  <LanguageSelector variant="full" className="w-full" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
