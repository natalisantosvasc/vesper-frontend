import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../Navigation/Navigation.jsx'
import './Header.css'

function Header({ onOpenBusiness }) {
  // menu do celular (no computador ele fica sempre aberto)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="header">
      <div className="header__content">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <span className="header__star" aria-hidden="true">
            ✦
          </span>
          Vésper
        </Link>

        <button
          type="button"
          className="header__burger"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <div className={isMenuOpen ? 'header__menu header__menu_open' : 'header__menu'}>
          <Navigation onLinkClick={closeMenu} />
          <button
            type="button"
            className="header__business"
            onClick={() => {
              closeMenu()
              onOpenBusiness()
            }}
          >
            Meu negócio
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
