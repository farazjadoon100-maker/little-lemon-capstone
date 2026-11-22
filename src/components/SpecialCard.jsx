import { Link } from 'react-router-dom'

function SpecialCard({ name, price, description, image }) {
  return (
    <article className="card">
      <img src={image} alt={name} width="600" height="400" loading="lazy" />
      <div className="card-body">
        <div className="card-heading">
          <h3 className="card-title">{name}</h3>
          <p className="card-price">{price}</p>
        </div>
        <p>{description}</p>
        <Link to="/order-online" className="card-link">
          Order a delivery<span className="visually-hidden"> of {name}</span>
        </Link>
      </div>
    </article>
  )
}

export default SpecialCard
