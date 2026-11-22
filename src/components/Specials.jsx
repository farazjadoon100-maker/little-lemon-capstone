import { Link } from 'react-router-dom'
import { specials } from '../data/specials'
import SpecialCard from './SpecialCard'

function Specials() {
  return (
    <section className="section" aria-labelledby="specials-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="specials-heading" className="section-title">
            This week&apos;s specials!
          </h2>
          <Link to="/menu" className="button">
            Online Menu
          </Link>
        </div>
        <ul className="grid">
          {specials.map((special) => (
            <li key={special.id}>
              <SpecialCard {...special} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Specials
