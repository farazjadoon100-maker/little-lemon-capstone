import { addDays, parseDateString, todayString } from './date'

export const MIN_GUESTS = 1
export const MAX_GUESTS = 10
export const MAX_DAYS_AHEAD = 90
export const MAX_REQUEST_LENGTH = 300
export const OCCASIONS = ['None', 'Birthday', 'Anniversary', 'Engagement', 'Business']

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[\d\s()-]+$/

/*
 * Checks every field and returns an object of error messages, e.g.
 * { date: 'Please choose a date.' }. An empty object means the form is valid.
 * Field order here is the order errors are shown and focused.
 */
export function validateBooking(values, { availableTimes = [], today = todayString() } = {}) {
  const errors = {}

  // Date
  const date = parseDateString(values.date)
  if (!values.date) {
    errors.date = 'Please choose a date.'
  } else if (!date) {
    errors.date = 'Please enter a valid date.'
  } else if (values.date < today) {
    errors.date = 'Please choose today or a future date.'
  } else if (values.date > addDays(today, MAX_DAYS_AHEAD)) {
    errors.date = `Bookings can be made up to ${MAX_DAYS_AHEAD} days in advance.`
  }

  // Time
  if (!errors.date) {
    if (availableTimes.length === 0) {
      errors.time = 'No tables are free on this date. Please choose another date.'
    } else if (!values.time) {
      errors.time = 'Please choose a time.'
    } else if (!availableTimes.includes(values.time)) {
      errors.time = 'That time is no longer available. Please choose another time.'
    }
  }

  // Guests (value comes from the input as a string)
  const guestsText = String(values.guests ?? '').trim()
  const guests = Number(guestsText)
  if (guestsText === '') {
    errors.guests = 'Please enter the number of guests.'
  } else if (!Number.isInteger(guests)) {
    errors.guests = 'Number of guests must be a whole number.'
  } else if (guests < MIN_GUESTS) {
    errors.guests = `At least ${MIN_GUESTS} guest is required.`
  } else if (guests > MAX_GUESTS) {
    errors.guests = `We can seat up to ${MAX_GUESTS} guests online. For larger groups, please call us.`
  }

  // Occasion
  if (!OCCASIONS.includes(values.occasion)) {
    errors.occasion = 'Please choose an occasion.'
  }

  // Name
  const name = (values.name ?? '').trim()
  if (name === '') {
    errors.name = 'Please enter your name.'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  } else if (name.length > 50) {
    errors.name = 'Name must be 50 characters or fewer.'
  }

  // Email
  const email = (values.email ?? '').trim()
  if (email === '') {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address, like name@example.com.'
  }

  // Phone (optional)
  const phone = (values.phone ?? '').trim()
  if (phone !== '') {
    const digits = phone.replace(/\D/g, '').length
    if (!PHONE_PATTERN.test(phone) || digits < 7 || digits > 15) {
      errors.phone = 'Please enter a valid phone number, or leave it empty.'
    }
  }

  // Special requests (optional)
  if ((values.requests ?? '').length > MAX_REQUEST_LENGTH) {
    errors.requests = `Please keep requests under ${MAX_REQUEST_LENGTH} characters.`
  }

  return errors
}
