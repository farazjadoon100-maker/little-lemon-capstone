import { Link } from 'react-router-dom'
import OpeningHours from '../components/OpeningHours'
import usePageTitle from '../hooks/usePageTitle'
import { restaurant } from '../data/restaurant'

function ContactPage() {
  usePageTitle('Contact')

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Contact us</h1>
          <p>Questions, large groups or special events? We&apos;d love to hear from you.</p>
        </div>
      </section>

      <div className="section">
        <div className="container">
          <div className="grid contact-grid">
          <section className="panel" aria-labelledby="contact-find-heading">
            <h2 id="contact-find-heading">Find us</h2>
            <address>
              {restaurant.addressLines.map((line) => (
                <span key={line} className="address-line">
                  {line}
                </span>
              ))}
            </address>
          </section>

          <section className="panel" aria-labelledby="contact-talk-heading">
            <h2 id="contact-talk-heading">Get in touch</h2>
            <p>
              Phone: <a href={restaurant.phoneHref}>{restaurant.phoneDisplay}</a>
              <br />
              Email: <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
            </p>
          </section>

          <section className="panel" aria-labelledby="contact-hours-heading">
            <h2 id="contact-hours-heading">When we&apos;re open</h2>
            <OpeningHours />
          </section>
          </div>
        </div>

        <div className="container contact-cta">
          <Link to="/reservations" className="button">
            Reserve a Table
          </Link>
        </div>
      </div>
    </>
  )
}

export default ContactPage
