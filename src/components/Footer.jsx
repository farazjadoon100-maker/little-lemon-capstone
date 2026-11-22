import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { navLinks } from '../data/navLinks'
import { restaurant } from '../data/restaurant'
import OpeningHours from './OpeningHours'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="grid footer-grid">
          <div>
            <img src={logo} alt="Little Lemon" className="footer-logo" width="100" height="27" />
          </div>

          <nav aria-labelledby="footer-nav-heading">
            <h2 id="footer-nav-heading">Navigation</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact-heading">
            <h2 id="footer-contact-heading">Contact</h2>
            <address>
              <p>
                {restaurant.addressLines.map((line) => (
                  <span key={line} className="address-line">
                    {line}
                  </span>
                ))}
              </p>
              <p>
                <a href={restaurant.phoneHref}>{restaurant.phoneDisplay}</a>
                <br />
                <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
              </p>
            </address>
          </section>

          <section aria-labelledby="footer-hours-heading">
            <h2 id="footer-hours-heading">Opening hours</h2>
            <OpeningHours />
          </section>
        </div>

        <p className="copyright">© {CURRENT_YEAR} Little Lemon. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
