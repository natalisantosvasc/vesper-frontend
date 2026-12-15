import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navigation from '../Navigation/Navigation.jsx'
import Icon from '../Icon/Icon.jsx'
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx'
import './Header.css'

function Header({ unseenNews, onOpenNews, onOpenBusiness }) {
  // menu do celular (no computador ele fica sempre aberto)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="header">
      <div className="header__content">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <img src="/logo.svg" alt="" width="32" height="32" />
          Vésper
        </Link>

        <div className="header__tools">
          <ThemeToggle />
          <button
            type="button"
            className="header__news"
            aria-label={unseenNews > 0 ? `Novidades (${unseenNews} sem ver)` : 'Novidades'}
            onClick={() => {
              closeMenu()
              onOpenNews()
            }}
          >
            <Icon name="bell" />
            {unseenNews > 0 && <span className="header__badge">{unseenNews}</span>}
          </button>
        </div>

        <button
          type="button"
          className="header__burger"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} size={26} />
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
