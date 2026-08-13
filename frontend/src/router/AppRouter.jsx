import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from '@layouts/MainLayout'

// Lazy-load pages for code splitting
const HomePage         = React.lazy(() => import('@pages/HomePage'))
const LegalRightsPage  = React.lazy(() => import('@pages/LegalRightsPage'))
const LegalRightDetail = React.lazy(() => import('@pages/LegalRightDetail'))
const SchemesPage      = React.lazy(() => import('@pages/SchemesPage'))
const SchemeDetailPage = React.lazy(() => import('@pages/SchemeDetailPage'))
const HelplinesPage       = React.lazy(() => import('@pages/HelplinesPage'))
const HelplineDetailPage  = React.lazy(() => import('@pages/HelplineDetailPage'))
const AIAssistantPage  = React.lazy(() => import('@pages/AIAssistantPage'))
const AboutPage        = React.lazy(() => import('@pages/AboutPage'))
const NotFoundPage     = React.lazy(() => import('@pages/NotFoundPage'))

/**
 * AppRouter — Defines all client-side routes using React Router v6.
 *
 * All routes are wrapped in MainLayout (Navbar + Footer).
 * Pages are lazy-loaded for better initial bundle performance.
 * Suspense fallback is handled by the parent App component.
 */
function AppRouter() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/"                 element={<HomePage />}        />
        <Route path="/legal-rights"     element={<LegalRightsPage />} />
        <Route path="/legal-rights/:id" element={<LegalRightDetail />}/>
        <Route path="/schemes"          element={<SchemesPage />}     />
        <Route path="/schemes/:id"      element={<SchemeDetailPage />}/>
        <Route path="/helplines"        element={<HelplinesPage />}      />
        <Route path="/helplines/:id"    element={<HelplineDetailPage />} />
        <Route path="/ai-assistant"     element={<AIAssistantPage />} />
        <Route path="/about"            element={<AboutPage />}       />
        <Route path="*"                 element={<NotFoundPage />}    />
      </Routes>
    </MainLayout>
  )
}

export default AppRouter
