import { useEffect, useRef, useState } from 'react'
import FormField from './FormField'
import { describedBy } from '../utils/describedBy'
import { addDays, formatDisplayTime, todayString } from '../utils/date'
import {
  MAX_DAYS_AHEAD,
  MAX_GUESTS,
  MAX_REQUEST_LENGTH,
  MIN_GUESTS,
  OCCASIONS,
  validateBooking,
} from '../utils/validateBooking'

const OCCASION_LABELS = { None: 'No special occasion' }

function getInitialValues(today) {
  return {
    date: today,
    time: '',
    guests: '2',
    occasion: 'None',
    name: '',
    email: '',
    phone: '',
    requests: '',
  }
}

/*
 * Props:
 *  availableTimes – array of 'HH:MM' strings for the selected date
 *  dispatch       – updates availableTimes when the date changes
 *  submitForm     – sends the booking; returns true on success
 *  today          – optional 'YYYY-MM-DD', mainly for tests
 */
function BookingForm({ availableTimes, dispatch, submitForm, today: todayProp }) {
  const [today] = useState(() => todayProp ?? todayString())
  const [values, setValues] = useState(() => getInitialValues(today))
  const [touched, setTouched] = useState({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const formRef = useRef(null)

  // Make sure the time list matches the date shown when the form first opens
  // (the user may have picked another date on an earlier visit).
  useEffect(() => {
    dispatch({ type: 'date_changed', date: today })
  }, [dispatch, today])

  // Errors are calculated from the current values on every render (no extra state needed)
  const errors = validateBooking(values, { availableTimes, today })
  const hasErrors = Object.keys(errors).length > 0

  // Only show a field's error after the user has left it, or tried to submit
  const visibleError = (field) => (touched[field] || submitAttempted ? errors[field] : undefined)

  const handleChange = (event) => {
    const { name, value } = event.target
    setSubmitError('')

    if (name === 'date') {
      // A new date has different free times, so the old time choice is cleared
      setValues((current) => ({ ...current, date: value, time: '' }))
      dispatch({ type: 'date_changed', date: value })
      return
    }
    setValues((current) => ({ ...current, [name]: value }))
  }

  const handleBlur = (event) => {
    const { name } = event.target
    setTouched((current) => ({ ...current, [name]: true }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitAttempted(true)

    if (hasErrors) {
      // Move focus to the first problem so keyboard users can fix it straight away
      const firstInvalidField = Object.keys(errors)[0]
      formRef.current.elements[firstInvalidField]?.focus()
      return
    }

    const booking = {
      date: values.date,
      time: values.time,
      guests: Number(values.guests),
      occasion: values.occasion,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      requests: values.requests.trim(),
    }

    const success = submitForm(booking)
    if (!success) {
      setSubmitError(
        'Sorry, we could not complete your reservation. Please try again, or call us on (312) 555-0123.',
      )
    }
  }

  // Shared props for every control, so each one is wired up the same way
  const controlProps = (name, hint) => {
    const id = `res-${name}`
    const error = visibleError(name)
    return {
      id,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': describedBy(id, { hint, error }),
    }
  }

  const hints = {
    date: `You can book up to ${MAX_DAYS_AHEAD} days ahead.`,
    guests: `Between ${MIN_GUESTS} and ${MAX_GUESTS} guests.`,
    phone: 'Optional. We only call if there is a problem with your booking.',
    requests: `Optional. Up to ${MAX_REQUEST_LENGTH} characters.`,
  }

  return (
    <form
      ref={formRef}
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="booking-form-heading"
    >
      <h2 id="booking-form-heading" className="visually-hidden">
        Reservation form
      </h2>
      <p className="field-hint">
        Fields marked <span aria-hidden="true">*</span>
        <span className="visually-hidden">with a star</span> are required.
      </p>

      {submitAttempted && hasErrors && (
        <div className="form-alert" role="alert">
          Please fix the highlighted fields before making your reservation.
        </div>
      )}
      {submitError && (
        <div className="form-alert" role="alert">
          {submitError}
        </div>
      )}

      <fieldset>
        <legend>Reservation details</legend>
        <div className="fields-grid">
          <FormField
            id="res-date"
            label="Choose date"
            required
            hint={hints.date}
            error={visibleError('date')}
          >
            <input
              type="date"
              required
              min={today}
              max={addDays(today, MAX_DAYS_AHEAD)}
              {...controlProps('date', hints.date)}
            />
          </FormField>

          <FormField id="res-time" label="Choose time" required error={visibleError('time')}>
            <select required {...controlProps('time')}>
              <option value="">
                {availableTimes.length > 0 ? 'Select a time' : 'No times available'}
              </option>
              {availableTimes.map((time) => (
                <option key={time} value={time}>
                  {formatDisplayTime(time)}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="res-guests"
            label="Number of guests"
            required
            hint={hints.guests}
            error={visibleError('guests')}
          >
            <input
              type="number"
              required
              min={MIN_GUESTS}
              max={MAX_GUESTS}
              step="1"
              inputMode="numeric"
              {...controlProps('guests', hints.guests)}
            />
          </FormField>

          <FormField id="res-occasion" label="Occasion" error={visibleError('occasion')}>
            <select {...controlProps('occasion')}>
              {OCCASIONS.map((occasion) => (
                <option key={occasion} value={occasion}>
                  {OCCASION_LABELS[occasion] ?? occasion}
                </option>
              ))}
            </select>
          </FormField>
        </div>
      </fieldset>

      <fieldset>
        <legend>Your details</legend>
        <div className="fields-grid">
          <FormField id="res-name" label="Full name" required error={visibleError('name')}>
            <input type="text" required autoComplete="name" maxLength={50} {...controlProps('name')} />
          </FormField>

          <FormField id="res-email" label="Email" required error={visibleError('email')}>
            <input type="email" required autoComplete="email" {...controlProps('email')} />
          </FormField>

          <FormField id="res-phone" label="Phone number" hint={hints.phone} error={visibleError('phone')}>
            <input type="tel" autoComplete="tel" {...controlProps('phone', hints.phone)} />
          </FormField>

          <FormField
            id="res-requests"
            label="Special requests"
            hint={hints.requests}
            error={visibleError('requests')}
            className="field-full"
          >
            <textarea rows="3" {...controlProps('requests', hints.requests)} />
          </FormField>
        </div>
      </fieldset>

      <div className="form-actions">
        <button type="submit" className="button">
          Make your reservation
        </button>
      </div>
    </form>
  )
}

export default BookingForm
