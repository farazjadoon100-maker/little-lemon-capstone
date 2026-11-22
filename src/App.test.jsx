import { describe, expect, test } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import { getBookings } from './utils/bookingStorage'
import { addDays, todayString } from './utils/date'

function renderApp(route = '/') {
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  )
  return userEvent.setup()
}

describe('App', () => {
  test('renders the homepage with semantic landmarks', () => {
    renderApp()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Little Lemon' })).toBeInTheDocument()
  })

  test('navigates to the booking page from the hero button', async () => {
    const user = renderApp()
    await user.click(screen.getByRole('link', { name: /reserve a table/i }))
    expect(screen.getByRole('heading', { level: 1, name: /reserve a table/i })).toBeInTheDocument()
  })

  test('marks the current page in the navigation', () => {
    renderApp('/reservations')
    const nav = screen.getByRole('navigation', { name: /main navigation/i })
    expect(within(nav).getByRole('link', { name: 'Reservations' })).toHaveAttribute('aria-current', 'page')
  })

  test('opens and closes the mobile menu', async () => {
    const user = renderApp()
    const toggle = screen.getByRole('button', { name: /open menu/i })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(screen.getByRole('button', { name: /close menu/i })).toHaveAttribute('aria-expanded', 'true')
  })

  test('shows a not found page for unknown addresses', () => {
    renderApp('/does-not-exist')
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument()
  })

  test('completes a booking, saves it and shows the confirmation', async () => {
    const user = renderApp('/reservations')
    const tomorrow = addDays(todayString(), 1)

    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: tomorrow } })
    const timeSelect = screen.getByLabelText(/choose time/i)
    const firstTime = within(timeSelect).getAllByRole('option')[1].value
    await user.selectOptions(timeSelect, firstTime)
    await user.type(screen.getByLabelText(/full name/i), 'Ahmed Masood')
    await user.type(screen.getByLabelText(/email/i), 'ahmed@example.com')

    await user.click(screen.getByRole('button', { name: /make your reservation/i }))

    expect(screen.getByRole('heading', { name: /your table is booked/i })).toBeInTheDocument()
    expect(screen.getByText(/thank you, ahmed masood/i)).toBeInTheDocument()

    const saved = getBookings()
    expect(saved).toHaveLength(1)
    expect(saved[0]).toMatchObject({ date: tomorrow, time: firstTime, guests: 2 })
  })

  test('confirmation page shows the saved booking after a refresh', () => {
    localStorage.setItem(
      'littleLemon.bookings',
      JSON.stringify([{ id: '1', date: '2030-01-15', time: '19:30', guests: 3, occasion: 'Birthday', name: 'Sara', email: 'sara@example.com' }]),
    )
    renderApp('/confirmed')
    expect(screen.getByText(/thank you, sara/i)).toBeInTheDocument()
    expect(screen.getByText('7:30 PM')).toBeInTheDocument()
  })

  test('confirmation page handles having no booking', () => {
    renderApp('/confirmed')
    expect(screen.getByRole('heading', { name: /no booking found/i })).toBeInTheDocument()
  })
})
