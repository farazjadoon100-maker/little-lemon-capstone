import { useState } from 'react'
import BookingForm from '../components/BookingForm'
import usePageTitle from '../hooks/usePageTitle'
import { getBookings } from '../utils/bookingStorage'
import { formatDisplayDate, formatDisplayTime, todayString } from '../utils/date'
import { MAX_GUESTS } from '../utils/validateBooking'

function BookingPage({ availableTimes, dispatch, submitForm }) {
  usePageTitle('Reserve a table')

  // Upcoming bookings saved in this browser (read once when the page opens)
  const [upcoming] = useState(() => {
    const today = todayString()
    return getBookings()
      .filter((booking) => booking.date >= today)
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
  })

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Reserve a table</h1>
          <p>Choose a date and time, tell us who&apos;s coming, and we&apos;ll keep a table ready.</p>
        </div>
      </section>

      <div className="section">
        <div className="container booking-layout">
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            submitForm={submitForm}
          />

          <aside aria-label="Booking information" className="booking-aside">
            <section className="panel" aria-labelledby="good-to-know-heading">
              <h2 id="good-to-know-heading">Good to know</h2>
              <ul>
                <li>Tables are available from 5:00 PM to 11:30 PM.</li>
                <li>Online bookings are for up to {MAX_GUESTS} guests.</li>
                <li>
                  For larger groups, call <a href="tel:+13125550123">(312) 555-0123</a>.
                </li>
              </ul>
            </section>

            {upcoming.length > 0 && (
              <section className="panel" aria-labelledby="your-bookings-heading">
                <h2 id="your-bookings-heading">Your upcoming bookings</h2>
                <ul className="booking-list">
                  {upcoming.map((booking) => (
                    <li key={booking.id}>
                      {formatDisplayDate(booking.date)} at {formatDisplayTime(booking.time)} –{' '}
                      {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      </div>
    </>
  )
}

export default BookingPage
