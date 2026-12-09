import './NothingFound.css'

function NothingFound({ text = 'Nenhum feriado encontrado para essa busca.' }) {
  return (
    <div className="nothing-found">
      <p className="nothing-found__title">Nada encontrado</p>
      <p className="nothing-found__text">{text}</p>
    </div>
  )
}

export default NothingFound
