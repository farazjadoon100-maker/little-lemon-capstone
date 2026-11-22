import { describe, expect, test } from 'vitest'
import { validateBooking } from './validateBooking'

const TODAY = '2030-01-10'
const options = { availableTimes: ['17:00', '18:30'], today: TODAY }

const validBooking = {
  date: '2030-01-12',
  time: '18:30',
  guests: '4',
  occasion: 'Birthday',
  name: 'Ahmed Masood',
  email: 'ahmed@example.com',
  phone: '',
  requests: '',
}

const errorsFor = (changes, opts = options) => validateBooking({ ...validBooking, ...changes }, opts)

describe('validateBooking', () => {
  test('returns no errors for a valid booking', () => {
    expect(validateBooking(validBooking, options)).toEqual({})
  })

  describe('date', () => {
    test('is required', () => {
      expect(errorsFor({ date: '' }).date).toBe('Please choose a date.')
    })
    test('rejects dates that do not exist', () => {
      expect(errorsFor({ date: '2030-02-31' }).date).toBe('Please enter a valid date.')
    })
    test('rejects dates in the past', () => {
      expect(errorsFor({ date: '2030-01-09' }).date).toBe('Please choose today or a future date.')
    })
    test('allows today', () => {
      expect(errorsFor({ date: TODAY }).date).toBeUndefined()
    })
    test('rejects dates more than 90 days ahead', () => {
      expect(errorsFor({ date: '2030-06-01' }).date).toMatch(/up to 90 days/)
    })
  })

  describe('time', () => {
    test('is required', () => {
      expect(errorsFor({ time: '' }).time).toBe('Please choose a time.')
    })
    test('must be one of the available times', () => {
      expect(errorsFor({ time: '21:00' }).time).toMatch(/no longer available/)
    })
    test('explains when no times are free', () => {
      const errors = errorsFor({}, { ...options, availableTimes: [] })
      expect(errors.time).toMatch(/No tables are free/)
    })
  })

  describe('guests', () => {
    test.each([
      ['', 'Please enter the number of guests.'],
      ['0', 'At least 1 guest is required.'],
      ['-3', 'At least 1 guest is required.'],
      ['2.5', 'Number of guests must be a whole number.'],
      ['abc', 'Number of guests must be a whole number.'],
    ])('rejects "%s"', (guests, message) => {
      expect(errorsFor({ guests }).guests).toBe(message)
    })

    test('rejects more than 10 guests', () => {
      expect(errorsFor({ guests: '11' }).guests).toMatch(/up to 10 guests/)
    })

    test.each(['1', '10'])('accepts the limit %s', (guests) => {
      expect(errorsFor({ guests }).guests).toBeUndefined()
    })
  })

  test('rejects an unknown occasion', () => {
    expect(errorsFor({ occasion: 'Party' }).occasion).toBe('Please choose an occasion.')
  })

  describe('name', () => {
    test('is required and ignores spaces only', () => {
      expect(errorsFor({ name: '   ' }).name).toBe('Please enter your name.')
    })
    test('must be at least 2 characters', () => {
      expect(errorsFor({ name: 'A' }).name).toBe('Name must be at least 2 characters.')
    })
  })

  describe('email', () => {
    test('is required', () => {
      expect(errorsFor({ email: '' }).email).toBe('Please enter your email address.')
    })
    test.each(['ahmed', 'ahmed@', 'ahmed@example', 'ahmed @example.com'])('rejects "%s"', (email) => {
      expect(errorsFor({ email }).email).toMatch(/valid email/)
    })
  })

  describe('phone (optional)', () => {
    test('can be left empty', () => {
      expect(errorsFor({ phone: '' }).phone).toBeUndefined()
    })
    test('accepts a normal phone number', () => {
      expect(errorsFor({ phone: '+1 (312) 555-0123' }).phone).toBeUndefined()
    })
    test.each(['12345', 'call me', '555-CALL-NOW'])('rejects "%s"', (phone) => {
      expect(errorsFor({ phone }).phone).toMatch(/valid phone/)
    })
  })

  test('rejects special requests over 300 characters', () => {
    expect(errorsFor({ requests: 'a'.repeat(301) }).requests).toMatch(/under 300/)
  })
})
