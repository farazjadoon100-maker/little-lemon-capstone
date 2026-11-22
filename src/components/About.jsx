import chefsImage from '../assets/chefs.svg'
import restaurantImage from '../assets/restaurant.svg'

// `isPage` makes the title an h1 when About is shown on its own page.
function About({ isPage = false }) {
  const Heading = isPage ? 'h1' : 'h2'

  return (
    <section className="section" aria-labelledby="about-heading">
      <div className="container about-inner">
        <div>
          <Heading id="about-heading" className="about-title">
            Little Lemon
          </Heading>
          <p className="about-subtitle">Chicago</p>
          <p>
            Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved to the
            United States to pursue their shared dream of owning a restaurant.
          </p>
          <p>
            To craft the menu, Mario relies on family recipes and his experience as a chef in
            Italy. Adrian does all the marketing for the restaurant and led the effort to expand
            the menu beyond classic Italian to incorporate additional cuisines from the
            Mediterranean region.
          </p>
        </div>
        <div className="about-images">
          <img src={restaurantImage} alt="Inside the Little Lemon restaurant" width="600" height="400" loading="lazy" />
          <img src={chefsImage} alt="Mario and Adrian preparing food" width="600" height="400" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

export default About
