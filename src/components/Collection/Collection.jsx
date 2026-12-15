import './Collection.css'

// Números contados no código em dezembro de 2026: 107 modelos, 115 dicas e 3.844 cidades.
// Mensagens: 3.325 textos diferentes em 2026 e 3.418 em 2027, juntando os feriados nacionais
// e as datas comerciais de Brasil, Estados Unidos, Portugal, Argentina e México com o público,
// a situação (abre, fecha, emenda), o idioma e o tipo de negócio.
// Se os textos mudarem, conte de novo antes de atualizar.
const numbers = [
  {
    value: '+3.000',
    label: 'mensagens diferentes por ano',
    text: 'Mais de 100 modelos, que mudam com a data, o público, o idioma e o negócio.',
  },
  {
    value: '+100',
    label: 'dicas práticas',
    text: 'De clima e de datas, feitas para o que o seu negócio faz.',
  },
  {
    value: '+3.800',
    label: 'cidades com feriados',
    text: 'Municipais e estaduais, além dos feriados nacionais.',
  },
  { value: '3', label: 'idiomas', text: 'Mensagens das datas em português, inglês e espanhol.' },
]

function Collection() {
  return (
    <section className="collection">
      <h2 className="collection__title">De onde vêm as mensagens prontas?</h2>
      <p className="collection__text">
        O Vésper já vem com um acervo de mensagens e dicas escritas para pequenos negócios. Você
        escolhe a data, e ele pega a mensagem certa e completa com o nome e o horário da sua
        empresa. As dicas seguem a mesma ideia: mudam conforme a data, o clima e o que o seu
        negócio faz.
      </p>
      <ul className="collection__list">
        {numbers.map((item) => (
          <li key={item.label} className="collection__item">
            <p className="collection__label">
              <span className="collection__value">{item.value}</span> {item.label}
            </p>
            <p className="collection__detail">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Collection
