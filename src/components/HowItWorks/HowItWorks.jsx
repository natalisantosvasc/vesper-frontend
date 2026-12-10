import './HowItWorks.css'

const steps = [
  { title: 'Conte do seu negócio', text: 'Nome, país, horário e equipe.' },
  {
    title: 'Veja o que vem por aí',
    text: 'Feriados, emendas, datas comerciais, aniversários, clima e fornecedores.',
  },
  { title: 'Avise todo mundo', text: 'Copie a mensagem pronta ou mande pelo WhatsApp.' },
]

function HowItWorks() {
  return (
    <section className="how">
      <h2 className="how__title">Como funciona</h2>
      <ol className="how__list">
        {steps.map((step, index) => (
          <li key={step.title} className="how__step">
            <span className="how__number">{index + 1}</span>
            <h3 className="how__step-title">{step.title}</h3>
            <p className="how__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default HowItWorks
