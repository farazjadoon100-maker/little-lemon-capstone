import { Link } from 'react-router-dom'
import { featuredDishes } from '../data/menu'
import DishCard from './DishCard'

function Specials() {
  return (
    <section className="section" aria-labelledby="specials-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="specials-heading" className="section-title">
            This week&apos;s specials!
          </h2>
          <Link to="/menu" className="button">
            See the full menu
          </Link>
        </div>
        <ul className="grid">
          {featuredDishes.map((dish) => (
            <li key={dish.id}>
              <DishCard {...dish} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Specials
