import { Link } from 'react-router-dom'
import heroImage from '../assets/hero-food.svg'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero-inner">
        <div>
          <h1 id="hero-heading">Little Lemon</h1>
          <p className="hero-subtitle">Chicago</p>
          <p className="hero-text">
            We are a family-owned Mediterranean restaurant, focused on traditional recipes served
            with a modern twist.
          </p>
          <Link to="/reservations" className="button">
            Reserve a Table
          </Link>
        </div>
        <img
          src={heroImage}
          alt="A plate of Little Lemon's Mediterranean dishes"
          width="360"
          height="450"
        />
      </div>
    </section>
  )
}

export default Hero
