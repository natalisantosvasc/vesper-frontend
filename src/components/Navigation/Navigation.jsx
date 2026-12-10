import { NavLink } from 'react-router-dom'
import './Navigation.css'

// NavLink coloca a classe "navigation__link_active" no link da página atual.
function linkClass({ isActive }) {
  return isActive ? 'navigation__link navigation__link_active' : 'navigation__link'
}

function Navigation() {
  return (
    <nav className="navigation">
      <ul className="navigation__list">
        <li className="navigation__item">
          <NavLink to="/" end className={linkClass}>
            Início
          </NavLink>
        </li>
        <li className="navigation__item">
          <NavLink to="/calendario" className={linkClass}>
            Calendário
          </NavLink>
        </li>
        <li className="navigation__item">
          <NavLink to="/clima" className={linkClass}>
            Clima
          </NavLink>
        </li>
        <li className="navigation__item">
          <NavLink to="/fornecedores" className={linkClass}>
            Fornecedores
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navigation
