import { Link } from 'react-router-dom'
import logo from '../assets/logo.svg'
import Nav from './Nav'

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <img src={logo} alt="Little Lemon home" width="180" height="49" />
        </Link>
        <Nav />
      </div>
    </header>
  )
}

export default Header
