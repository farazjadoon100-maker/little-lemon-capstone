import { restaurant } from '../data/restaurant'

// A description list pairs each set of days with its hours.
function OpeningHours() {
  return (
    <dl className="hours-list">
      {restaurant.openingHours.map((row) => (
        <div key={row.days}>
          <dt>{row.days}</dt>
          <dd>{row.hours}</dd>
        </div>
      ))}
    </dl>
  )
}

export default OpeningHours
