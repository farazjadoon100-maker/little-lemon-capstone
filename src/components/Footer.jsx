import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import { navLinks } from '../data/navLinks'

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
                123 Lemon Street
                <br />
                Chicago, IL 60601
              </p>
              <p>
                <a href="tel:+13125550123">(312) 555-0123</a>
                <br />
                <a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a>
              </p>
            </address>
          </section>

          <section aria-labelledby="footer-social-heading">
            <h2 id="footer-social-heading">Social media</h2>
            <ul>
              <li>
                <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
                  Facebook<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                  Instagram<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </section>
        </div>

        <p className="copyright">© {CURRENT_YEAR} Little Lemon. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
