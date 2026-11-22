import { describe, expect, test } from 'vitest'
import { fetchAPI } from '../api/bookingApi'
import { getAvailableTimes, initializeTimes, updateTimes } from './availableTimes'
import { STORAGE_KEY } from './bookingStorage'

const FUTURE_DATE = '2030-01-15'
const apiTimes = fetchAPI(new Date(2030, 0, 15))

describe('initializeTimes', () => {
  test('returns the API times for the given date', () => {
    expect(apiTimes.length).toBeGreaterThan(0)
    expect(initializeTimes(FUTURE_DATE)).toEqual(apiTimes)
  })

  test('returns an array for today when called with no date', () => {
    expect(Array.isArray(initializeTimes())).toBe(true)
  })
})

describe('updateTimes', () => {
  test('returns the API times for the new date on "date_changed"', () => {
    const newState = updateTimes([], { type: 'date_changed', date: FUTURE_DATE })
    expect(newState).toEqual(apiTimes)
  })

  test('returns the same state for an unknown action', () => {
    const state = ['17:00', '18:00']
    expect(updateTimes(state, { type: 'unknown' })).toBe(state)
  })

  test('removes a time that was just booked on "booking_saved"', () => {
    const bookedTime = apiTimes[0]
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ date: FUTURE_DATE, time: bookedTime }]))

    const newState = updateTimes(apiTimes, { type: 'booking_saved', date: FUTURE_DATE })
    expect(newState).not.toContain(bookedTime)
    expect(newState).toHaveLength(apiTimes.length - 1)
  })
})

describe('getAvailableTimes', () => {
  test('returns an empty list for an invalid date', () => {
    expect(getAvailableTimes('')).toEqual([])
    expect(getAvailableTimes('not-a-date')).toEqual([])
  })

  test('only removes bookings on the same date', () => {
    const bookings = [{ date: '2030-01-16', time: apiTimes[0] }]
    expect(getAvailableTimes(FUTURE_DATE, { bookings })).toEqual(apiTimes)
  })

  test('hides times that have already passed today', () => {
    const now = new Date(2030, 0, 15, 20, 15) // 8:15 PM on the same day
    const times = getAvailableTimes(FUTURE_DATE, { bookings: [], now })
    const expected = apiTimes.filter((t) => Number(t.split(':')[0]) * 60 + Number(t.split(':')[1]) > 20 * 60 + 15)
    expect(times).toEqual(expected)
  })
})
