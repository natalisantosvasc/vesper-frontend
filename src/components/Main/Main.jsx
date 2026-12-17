import { Link } from 'react-router-dom'
import HeroArt from '../HeroArt/HeroArt.jsx'
import NextHoliday from '../NextHoliday/NextHoliday.jsx'
import HowItWorks from '../HowItWorks/HowItWorks.jsx'
import Collection from '../Collection/Collection.jsx'
import About from '../About/About.jsx'
import Icon from '../Icon/Icon.jsx'
import './Main.css'

function Main({
  countryCode,
  team,
  ownHolidays,
  onCreateMessage,
  onOpenBusiness,
  onOpenTransfer,
}) {
  return (
    <main className="main">
      <section className="hero">
        <div className="hero__content">
          <div className="hero__info">
            <h1 className="hero__title">Seu negócio preparado na véspera.</h1>
            <p className="hero__subtitle">
              Feriados, datas comerciais, aniversários da equipe, previsão do tempo e
              consulta de parceiros pelo CNPJ, com mensagens prontas para avisar clientes,
              equipe e fornecedores com antecedência.
            </p>
            <Link to="/calendario" className="hero__button">
              Ver o calendário
            </Link>
            <div className="hero__privacy">
              <p className="hero__privacy-text">
                <Icon name="lock" size={18} className="hero__privacy-icon" />
                Sem cadastro. Os dados do seu negócio e da sua equipe ficam guardados só neste
                navegador, neste aparelho.
              </p>
              <button type="button" className="hero__transfer" onClick={onOpenTransfer}>
                <Icon name="arrow" size={18} />
                <span className="hero__transfer-text">
                  <span>Como levar meus dados</span>
                  <span>para outro navegador ou aparelho</span>
                </span>
              </button>
            </div>
          </div>
          <HeroArt className="hero__art" />
        </div>
      </section>
      <NextHoliday
        countryCode={countryCode}
        team={team}
        ownHolidays={ownHolidays}
        onCreateMessage={onCreateMessage}
        onOpenBusiness={onOpenBusiness}
      />
      <HowItWorks />
      <Collection />
      <About />
    </main>
  )
}

export default Main
