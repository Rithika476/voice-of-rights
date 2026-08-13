import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

/**
 * MainLayout — Root layout wrapping every page.
 *
 * Structure:
 *   fixed Navbar
 *   ├── <main> pt-16 (accounts for fixed navbar height)
 *   │   └── {children}
 *   └── Footer
 */
function MainLayout({ children }) {
  const { pathname } = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950">
      <Navbar />

      {/* pt-16 offsets the fixed navbar (h-16). lg:pt-18 for larger screens */}
      <main className="flex-1 pt-16 lg:pt-[4.5rem]">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout
