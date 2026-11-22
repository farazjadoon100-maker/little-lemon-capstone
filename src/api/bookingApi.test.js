import { describe, expect, test } from 'vitest'
import { fetchAPI, submitAPI } from './bookingApi'

describe('fetchAPI', () => {
  test('returns times between 17:00 and 23:30 in HH:MM format', () => {
    const times = fetchAPI(new Date(2030, 0, 15))
    times.forEach((time) => {
      expect(time).toMatch(/^(17|18|19|20|21|22|23):(00|30)$/)
    })
  })

  test('returns the same times for the same day of the month', () => {
    expect(fetchAPI(new Date(2030, 0, 15))).toEqual(fetchAPI(new Date(2030, 5, 15)))
  })
})

describe('submitAPI', () => {
  test('accepts a booking', () => {
    expect(submitAPI({ date: '2030-01-15', time: '18:00', guests: 2 })).toBe(true)
  })
})
