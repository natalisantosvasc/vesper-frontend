import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <main className="not-found">
      <h1 className="not-found__title">Página não encontrada</h1>
      <p className="not-found__text">Esse endereço não existe no Vésper.</p>
      <Link to="/" className="not-found__link">
        Voltar para o início
      </Link>
    </main>
  )
}

export default NotFound
