import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'

// Used for pages that are outside the scope of the capstone (Menu, Order Online, Login).
function ComingSoonPage({ title }) {
  usePageTitle(title)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{title}</h1>
          <p>This page is coming soon.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p>In the meantime, you can reserve a table online.</p>
          <Link to="/reservations" className="button">
            Reserve a Table
          </Link>
        </div>
      </section>
    </>
  )
}

export default ComingSoonPage
