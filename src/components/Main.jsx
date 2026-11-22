import { useEffect, useReducer, useRef } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'
import BookingPage from '../pages/BookingPage'
import ConfirmedBooking from '../pages/ConfirmedBooking'
import ComingSoonPage from '../pages/ComingSoonPage'
import NotFoundPage from '../pages/NotFoundPage'
import { submitAPI } from '../api/bookingApi'
import { initializeTimes, updateTimes } from '../utils/availableTimes'
import { saveBooking } from '../utils/bookingStorage'

function Main() {
  const mainRef = useRef(null)
  const isFirstRender = useRef(true)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // Available booking times live here so they survive moving between pages.
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes)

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

  // Returns true if the booking was accepted, false otherwise.
  const submitForm = (formData) => {
    let accepted = false
    try {
      accepted = submitAPI(formData)
    } catch {
      accepted = false
    }
    if (!accepted) return false

    const savedBooking = saveBooking(formData)
    dispatch({ type: 'booking_saved', date: formData.date })
    navigate('/confirmed', { state: { booking: savedBooking } })
    return true
  }

  return (
    <main id="main-content" ref={mainRef} tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/reservations"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="/menu" element={<ComingSoonPage title="Menu" />} />
        <Route path="/order-online" element={<ComingSoonPage title="Order Online" />} />
        <Route path="/login" element={<ComingSoonPage title="Login" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  )
}

export default Main
