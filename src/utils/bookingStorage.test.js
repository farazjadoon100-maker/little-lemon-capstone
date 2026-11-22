import { describe, expect, test, vi } from 'vitest'
import { STORAGE_KEY, getBookings, getLatestBooking, saveBooking } from './bookingStorage'

const booking = { date: '2030-01-15', time: '18:00', guests: 2, name: 'Ahmed' }

describe('bookingStorage', () => {
  test('returns an empty list when nothing is saved', () => {
    expect(getBookings()).toEqual([])
    expect(getLatestBooking()).toBeNull()
  })

  test('saves a booking with an id and reads it back', () => {
    const saved = saveBooking(booking)
    expect(saved).toMatchObject(booking)
    expect(saved.id).toBeTruthy()
    expect(getBookings()).toEqual([saved])
  })

  test('keeps earlier bookings and returns the latest one', () => {
    saveBooking(booking)
    const second = saveBooking({ ...booking, time: '19:00' })
    expect(getBookings()).toHaveLength(2)
    expect(getLatestBooking()).toEqual(second)
  })

  test('ignores corrupted or unexpected data', () => {
    localStorage.setItem(STORAGE_KEY, '{not valid json')
    expect(getBookings()).toEqual([])

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ not: 'an array' }))
    expect(getBookings()).toEqual([])
  })

  test('does not crash when localStorage is full or blocked', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError')
    })
    expect(() => saveBooking(booking)).not.toThrow()
  })
})
