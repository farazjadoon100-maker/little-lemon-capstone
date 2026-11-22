import { describe, expect, test, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BookingForm from './BookingForm'

const TODAY = '2030-01-10'
const TIMES = ['17:00', '18:30', '20:00']

function renderForm(props = {}) {
  const dispatch = vi.fn()
  const submitForm = vi.fn(() => true)
  render(
    <BookingForm
      availableTimes={TIMES}
      dispatch={dispatch}
      submitForm={submitForm}
      today={TODAY}
      {...props}
    />,
  )
  return { dispatch, submitForm, user: userEvent.setup() }
}

async function fillValidForm(user) {
  await user.selectOptions(screen.getByLabelText(/choose time/i), '18:30')
  await user.clear(screen.getByLabelText(/number of guests/i))
  await user.type(screen.getByLabelText(/number of guests/i), '4')
  await user.selectOptions(screen.getByLabelText(/occasion/i), 'Anniversary')
  await user.type(screen.getByLabelText(/full name/i), 'Ahmed Masood')
  await user.type(screen.getByLabelText(/email/i), 'ahmed@example.com')
}

describe('BookingForm – rendering', () => {
  test('renders every field with a label', () => {
    renderForm()
    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/choose time/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /make your reservation/i })).toBeInTheDocument()
  })

  test('shows the available times as options', () => {
    renderForm()
    const options = screen.getAllByRole('option', { name: /PM$/ })
    expect(options.map((o) => o.value)).toEqual(TIMES)
    expect(screen.getByRole('option', { name: '6:30 PM' })).toBeInTheDocument()
  })

  test('uses HTML5 validation attributes', () => {
    renderForm()
    const date = screen.getByLabelText(/choose date/i)
    expect(date).toHaveAttribute('type', 'date')
    expect(date).toBeRequired()
    expect(date).toHaveAttribute('min', TODAY)

    const guests = screen.getByLabelText(/number of guests/i)
    expect(guests).toHaveAttribute('type', 'number')
    expect(guests).toHaveAttribute('min', '1')
    expect(guests).toHaveAttribute('max', '10')

    expect(screen.getByLabelText(/choose time/i)).toBeRequired()
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('type', 'email')
  })

  test('tells the user when no times are available', () => {
    renderForm({ availableTimes: [] })
    expect(screen.getByRole('option', { name: 'No times available' })).toBeInTheDocument()
  })
})

describe('BookingForm – interactions', () => {
  test('syncs available times for the starting date when it opens', () => {
    const { dispatch } = renderForm()
    expect(dispatch).toHaveBeenCalledWith({ type: 'date_changed', date: TODAY })
  })

  test('dispatches a date change and clears the chosen time', async () => {
    const { dispatch, user } = renderForm()
    await user.selectOptions(screen.getByLabelText(/choose time/i), '18:30')

    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: '2030-01-20' } })

    expect(dispatch).toHaveBeenLastCalledWith({ type: 'date_changed', date: '2030-01-20' })
    expect(screen.getByLabelText(/choose time/i)).toHaveValue('')
  })

  test('shows an error when the user leaves a required field empty', async () => {
    const { user } = renderForm()
    const name = screen.getByLabelText(/full name/i)

    await user.click(name)
    await user.tab()

    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(name.getAttribute('aria-describedby')).toContain('res-name-error')
  })

  test('does not show errors before the user interacts', () => {
    renderForm()
    expect(screen.queryByText('Please enter your name.')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

describe('BookingForm – submitting', () => {
  test('blocks an empty submission, shows errors and focuses the first invalid field', async () => {
    const { submitForm, user } = renderForm()

    await user.click(screen.getByRole('button', { name: /make your reservation/i }))

    expect(submitForm).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent(/fix the highlighted fields/i)
    expect(screen.getByText('Please choose a time.')).toBeInTheDocument()
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Please enter your email address.')).toBeInTheDocument()
    expect(screen.getByLabelText(/choose time/i)).toHaveFocus()
  })

  test('blocks a booking with too many guests', async () => {
    const { submitForm, user } = renderForm()
    await fillValidForm(user)
    await user.clear(screen.getByLabelText(/number of guests/i))
    await user.type(screen.getByLabelText(/number of guests/i), '12')

    await user.click(screen.getByRole('button', { name: /make your reservation/i }))

    expect(submitForm).not.toHaveBeenCalled()
    expect(screen.getByText(/up to 10 guests/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/number of guests/i)).toHaveFocus()
  })

  test('blocks a booking for a past date', async () => {
    const { submitForm, user } = renderForm()
    await fillValidForm(user)
    fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: '2030-01-01' } })

    await user.click(screen.getByRole('button', { name: /make your reservation/i }))

    expect(submitForm).not.toHaveBeenCalled()
    expect(screen.getByText('Please choose today or a future date.')).toBeInTheDocument()
  })

  test('submits a valid booking with cleaned-up data', async () => {
    const { submitForm, user } = renderForm()
    await fillValidForm(user)
    await user.type(screen.getByLabelText(/special requests/i), '  Window seat please  ')

    await user.click(screen.getByRole('button', { name: /make your reservation/i }))

    expect(submitForm).toHaveBeenCalledTimes(1)
    expect(submitForm).toHaveBeenCalledWith({
      date: TODAY,
      time: '18:30',
      guests: 4,
      occasion: 'Anniversary',
      name: 'Ahmed Masood',
      email: 'ahmed@example.com',
      phone: '',
      requests: 'Window seat please',
    })
  })

  test('shows an error message if the booking could not be completed', async () => {
    const { user } = renderForm({ submitForm: vi.fn(() => false) })
    await fillValidForm(user)

    await user.click(screen.getByRole('button', { name: /make your reservation/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(/could not complete your reservation/i)
  })
})
