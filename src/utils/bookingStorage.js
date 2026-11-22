// Saves bookings in the browser's localStorage so they survive a page refresh.
// Every call is wrapped in try/catch: storage can be full, blocked (private
// mode) or contain corrupted data, and the app must keep working anyway.

export const STORAGE_KEY = 'littleLemon.bookings'

export function getBookings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function saveBooking(booking) {
  const record = { ...booking, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}` }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...getBookings(), record]))
  } catch {
    // The booking was still accepted by the API; it just won't be remembered locally.
  }
  return record
}

export function getLatestBooking() {
  const bookings = getBookings()
  return bookings.length > 0 ? bookings[bookings.length - 1] : null
}
