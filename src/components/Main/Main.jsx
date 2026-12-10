import { Link } from 'react-router-dom'
import NextHoliday from '../NextHoliday/NextHoliday.jsx'
import About from '../About/About.jsx'
import './Main.css'

function Main({ countryCode, team, onCreateMessage }) {
  return (
    <main className="main">
      <section className="hero">
        <h1 className="hero__title">Seu negócio preparado na véspera.</h1>
        <p className="hero__subtitle">
          Feriados de vários países, datas comerciais e mensagens prontas para
          avisar clientes, equipe e fornecedores com antecedência.
        </p>
        <Link to="/calendario" className="hero__button">
          Ver o calendário
        </Link>
      </section>
      <NextHoliday countryCode={countryCode} team={team} onCreateMessage={onCreateMessage} />
      <About />
    </main>
  )
}

export default Main
