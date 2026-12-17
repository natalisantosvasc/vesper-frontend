import photo from '../../assets/nati.jpg'
import AlvaInvite from '../AlvaInvite/AlvaInvite.jsx'
import Icon from '../Icon/Icon.jsx'
import './About.css'

function About() {
  return (
    <section className="about">
      <div className="about__content">
        <h2 className="about__title">Sobre a autora</h2>
        <p className="about__text">
          Oi, eu sou a Nátali, desenvolvedora web e criadora do Orbix, um sistema de
          organização para empresas. Meu objetivo é criar soluções que ajudem cada negócio a se
          organizar melhor e, com isso, a trabalhar com mais leveza.
        </p>
        <p className="about__text">
          O Vésper nasceu dessa mesma ideia: organizar a véspera de cada ação da empresa.
          Feriados, datas comerciais, aniversários da equipe, a previsão do tempo e a
          consulta de parceiros pelo CNPJ, tudo com antecedência, porque se preparar é o
          passo que vem antes do sucesso. O Vésper está aqui para ajudar você a dar esse
          passo.
        </p>
        {/* assinatura, igual à do site do Orbix */}
        <div className="about__signature">
          <div className="about__photo-frame">
            <img className="about__photo" src={photo} alt="Foto da Nátali" />
          </div>
          <p className="about__name">
            Nátali S. Vasconcellos
            <span className="about__role">Criadora do Vésper</span>
          </p>
        </div>
        <a
          className="about__link"
          href="https://orbixapp.co"
          target="_blank"
          rel="noreferrer"
        >
          Conheça o Orbix <Icon name="arrow" size={18} />
        </a>
        <AlvaInvite />
      </div>
    </section>
  )
}

export default About
