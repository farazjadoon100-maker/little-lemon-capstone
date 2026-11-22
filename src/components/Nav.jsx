import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <nav aria-label="Main navigation">
      {/* Only visible on small screens (see CSS) */}
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="hamburger" aria-hidden="true" />
      </button>

      <ul id="primary-navigation" className={`nav-list${isOpen ? ' is-open' : ''}`}>
        {navLinks.map((link) => (
          <li key={link.to}>
            {/* NavLink adds aria-current="page" to the active link automatically */}
            <NavLink to={link.to} end={link.to === '/'} onClick={closeMenu}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav
