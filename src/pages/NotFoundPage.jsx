import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle'

function NotFoundPage() {
  usePageTitle('Page not found')

  return (
    <section className="page-hero">
      <div className="container">
        <h1>Page not found</h1>
        <p>Sorry, we couldn&apos;t find that page.</p>
        <p>
          <Link to="/" className="button">
            Back to home
          </Link>
        </p>
      </div>
    </section>
  )
}

export default NotFoundPage
