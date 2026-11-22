import { fetchAPI } from '../api/bookingApi'
import { getBookings } from './bookingStorage'
import { parseDateString, timeToMinutes, todayString } from './date'

/*
 * Times a customer can actually book on a date:
 *  1. start from the times the API returns,
 *  2. remove times already booked on this device,
 *  3. if the date is today, remove times that have already passed.
 */
export function getAvailableTimes(dateString, { bookings = getBookings(), now = new Date() } = {}) {
  const date = parseDateString(dateString)
  if (!date) return []

  const bookedTimes = bookings.filter((b) => b.date === dateString).map((b) => b.time)
  let times = fetchAPI(date).filter((time) => !bookedTimes.includes(time))

  if (dateString === todayString(now)) {
    const nowMinutes = now.getHours() * 60 + now.getMinutes()
    times = times.filter((time) => timeToMinutes(time) > nowMinutes)
  }
  return times
}

// Initial state for the availableTimes reducer: today's times.
export function initializeTimes(date = todayString()) {
  return getAvailableTimes(date)
}

// Reducer used with useReducer in Main.jsx.
export function updateTimes(state, action) {
  switch (action.type) {
    case 'date_changed':
    case 'booking_saved':
      return getAvailableTimes(action.date)
    default:
      return state
  }
}
