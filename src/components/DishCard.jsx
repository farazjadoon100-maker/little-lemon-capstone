// One dish: image, name, price and description. Used on the homepage and the menu page.
function DishCard({ name, price, description, image }) {
  return (
    <article className="card">
      <img src={image} alt={name} width="600" height="400" loading="lazy" />
      <div className="card-body">
        <div className="card-heading">
          <h3 className="card-title">{name}</h3>
          <p className="card-price">{price}</p>
        </div>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default DishCard
