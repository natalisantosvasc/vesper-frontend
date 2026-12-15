import { Link } from 'react-router-dom'
import Modal from '../Modal/Modal.jsx'
import { formatDate } from '../../utils/dates.js'
import { news } from '../../utils/news.js'
import './NewsModal.css'

// Lista de novidades do Vésper, aberta pelo sininho.
function NewsModal({ onOpenBusiness, onClose }) {
  return (
    <Modal title="Novidades" subtitle="O que chegou de novo no Vésper." onClose={onClose}>
      {news.length === 0 && (
        <p className="news__empty">
          Nenhuma novidade por enquanto. Quando chegar algo novo, você vê aqui.
        </p>
      )}
      <ul className="news">
        {news.map((item) => (
          <li key={item.id} className="news__item">
            <time className="news__date" dateTime={item.date}>
              {formatDate(item.date)}
            </time>
            <h3 className="news__title">{item.title}</h3>
            <p className="news__text">{item.text}</p>
            {item.action.to ? (
              <Link className="news__action" to={item.action.to} onClick={onClose}>
                {item.action.label}
              </Link>
            ) : (
              <button type="button" className="news__action" onClick={onOpenBusiness}>
                {item.action.label}
              </button>
            )}
          </li>
        ))}
      </ul>
    </Modal>
  )
}

export default NewsModal
