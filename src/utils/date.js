// Dates are handled as 'YYYY-MM-DD' strings (the value of <input type="date">)
// and converted using the local time zone, to avoid off-by-one-day bugs.

const pad = (n) => String(n).padStart(2, '0')

export function toDateString(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function todayString(now = new Date()) {
  return toDateString(now)
}

// Returns a Date, or null if the string is not a real calendar date.
export function parseDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  // Rejects dates like 2026-02-31 that JavaScript would roll over
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null
  }
  return date
}

export function addDays(dateString, days) {
  const date = parseDateString(dateString)
  date.setDate(date.getDate() + days)
  return toDateString(date)
}

// 'HH:MM' -> minutes since midnight, for comparing times
export function timeToMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

// '17:30' -> '5:30 PM'
export function formatDisplayTime(time) {
  const [hours, minutes] = time.split(':').map(Number)
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  return `${hour12}:${pad(minutes)} ${suffix}`
}

export function formatDisplayDate(dateString) {
  const date = parseDateString(dateString)
  if (!date) return dateString
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
