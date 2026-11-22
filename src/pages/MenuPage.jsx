import DishCard from '../components/DishCard'
import usePageTitle from '../hooks/usePageTitle'
import { menu, menuCategories } from '../data/menu'

function MenuPage() {
  usePageTitle('Menu')

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Our menu</h1>
          <p>Traditional Mediterranean recipes, made fresh every day with a modern twist.</p>
        </div>
      </section>

      {menuCategories.map((category) => (
        <section key={category} className="section menu-section" aria-labelledby={`menu-${category}`}>
          <div className="container">
            <h2 id={`menu-${category}`} className="section-title">
              {category}
            </h2>
            <ul className="grid grid-fill">
              {menu
                .filter((dish) => dish.category === category)
                .map((dish) => (
                  <li key={dish.id}>
                    <DishCard {...dish} />
                  </li>
                ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  )
}

export default MenuPage
