import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'
import { getLatestBooking } from '../utils/bookingStorage'
import { formatDisplayDate, formatDisplayTime } from '../utils/date'

function ConfirmedBooking() {
  usePageTitle('Booking confirmed')
  const location = useLocation()

  // Booking comes from the form via router state. If the page was refreshed,
  // that state is gone, so fall back to the last booking saved in localStorage.
  const [booking] = useState(() => location.state?.booking ?? getLatestBooking())

  if (!booking) {
    return (
      <section className="section">
        <div className="container confirmation">
          <h1 className="section-title">No booking found</h1>
          <p>We couldn&apos;t find a recent reservation in this browser.</p>
          <Link to="/reservations" className="button">
            Reserve a table
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container confirmation">
        <div className="confirmation-icon" aria-hidden="true">
          ✓
        </div>
        <h1 className="section-title">Your table is booked!</h1>
        <p>Thank you, {booking.name}. Here are your reservation details.</p>
        <p className="demo-note" role="note">
          <strong>Demo project:</strong> this booking is saved only in this browser. It uses the
          course&apos;s mock API, so no real table has been reserved.
        </p>

        <dl className="booking-summary">
          <dt>Date</dt>
          <dd>{formatDisplayDate(booking.date)}</dd>
          <dt>Time</dt>
          <dd>{formatDisplayTime(booking.time)}</dd>
          <dt>Guests</dt>
          <dd>{booking.guests}</dd>
          <dt>Occasion</dt>
          <dd>{booking.occasion === 'None' ? 'No special occasion' : booking.occasion}</dd>
          {booking.requests && (
            <>
              <dt>Requests</dt>
              <dd>{booking.requests}</dd>
            </>
          )}
        </dl>

        <Link to="/" className="button">
          Back to home
        </Link>
      </div>
    </section>
  )
}

export default ConfirmedBooking
