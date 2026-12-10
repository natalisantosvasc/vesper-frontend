import { NavLink } from 'react-router-dom'
import './Navigation.css'

// NavLink coloca a classe "navigation__link_active" no link da página atual.
function linkClass({ isActive }) {
  return isActive ? 'navigation__link navigation__link_active' : 'navigation__link'
}

const links = [
  { to: '/', label: 'Início' },
  { to: '/calendario', label: 'Calendário' },
  { to: '/clima', label: 'Clima' },
  { to: '/fornecedores', label: 'Fornecedores' },
]

function Navigation({ onLinkClick }) {
  return (
    <nav className="navigation" aria-label="Principal">
      <ul className="navigation__list">
        {links.map((link) => (
          <li key={link.to} className="navigation__item">
            <NavLink to={link.to} end className={linkClass} onClick={onLinkClick}>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
