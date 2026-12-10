import './ComingSoon.css'

// Página de ferramenta que ainda vai ser feita (Clima, Fornecedores).
function ComingSoon({ title, text }) {
  return (
    <main className="coming-soon">
      <h1 className="coming-soon__title">
        {title} <span className="coming-soon__badge">Em breve</span>
      </h1>
      <p className="coming-soon__text">{text}</p>
    </main>
  )
}

export default ComingSoon
