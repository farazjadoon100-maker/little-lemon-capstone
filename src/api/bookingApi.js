/*
 * Mock booking API, matching the behaviour of the course's api.js script
 * (fetchAPI / submitAPI). Kept as a local module so the app and tests work
 * offline and don't depend on an external <script> tag.
 *
 * fetchAPI returns a stable, "random-looking" list of times for a given
 * day of the month, between 17:00 and 23:30.
 */

function seededRandom(seed) {
  const modulus = 2 ** 35 - 31
  const multiplier = 185852
  let state = seed % modulus
  return () => {
    state = (state * multiplier) % modulus
    return state / modulus
  }
}

export function fetchAPI(date) {
  const times = []
  const random = seededRandom(date.getDate())

  for (let hour = 17; hour <= 23; hour++) {
    if (random() < 0.5) times.push(`${hour}:00`)
    if (random() < 0.5) times.push(`${hour}:30`)
  }
  return times
}

// The course API always accepts the booking. Returns true on success.
// eslint-disable-next-line no-unused-vars
export function submitAPI(formData) {
  return true
}
