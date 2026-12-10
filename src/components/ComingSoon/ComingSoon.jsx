import { Link } from 'react-router-dom'
import './ComingSoon.css'

// Página de ferramenta que ainda vai ser feita (Clima, Fornecedores).
function ComingSoon({ icon, title, text }) {
  return (
    <main className="coming-soon">
      <span className="coming-soon__icon" aria-hidden="true">
        {icon}
      </span>
      <span className="coming-soon__badge">Em breve</span>
      <h1 className="coming-soon__title">{title}</h1>
      <p className="coming-soon__text">{text}</p>
      <Link to="/calendario" className="coming-soon__link">
        Enquanto isso, veja o calendário →
      </Link>
    </main>
  )
}

export default ComingSoon
