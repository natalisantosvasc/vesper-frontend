import { Link } from 'react-router-dom'
import Navigation from '../Navigation/Navigation.jsx'
import './Header.css'

function Header({ onOpenBusiness }) {
  return (
    <header className="header">
      <Link to="/" className="header__logo">
        ✦ Vésper
      </Link>
      <Navigation />
      <button type="button" className="header__business" onClick={onOpenBusiness}>
        Meu negócio
      </button>
    </header>
  )
}

export default Header
