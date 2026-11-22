import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'
import ComingSoonPage from '../pages/ComingSoonPage'
import NotFoundPage from '../pages/NotFoundPage'

function Main() {
  const mainRef = useRef(null)
  const isFirstRender = useRef(true)
  const { pathname } = useLocation()

  // After navigating, scroll to the top and move focus to the new page content
  // so keyboard and screen-reader users start at the right place.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus()
  }, [pathname])

  return (
    <main id="main-content" ref={mainRef} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/menu" element={<ComingSoonPage title="Menu" />} />
        <Route path="/order-online" element={<ComingSoonPage title="Order Online" />} />
        <Route path="/login" element={<ComingSoonPage title="Login" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  )
}

export default Main
