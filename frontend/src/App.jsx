import React, { Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRouter from './router/AppRouter'
import { LanguageProvider } from './context/LanguageContext'
import Spinner from './components/ui/Spinner'

/**
 * App — root component.
 *
 * Provider order (outer → inner):
 *   BrowserRouter → LanguageProvider → AppRouter
 *
 * Suspense is required by react-i18next for async translation loading.
 */
function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Suspense fallback={<Spinner fullScreen />}>
          <AppRouter />
        </Suspense>
      </LanguageProvider>
    </BrowserRouter>
  )
}

export default App
