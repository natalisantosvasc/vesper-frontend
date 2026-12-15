import './Collection.css'

// Números contados no código em dezembro de 2026 (107 mensagens, 115 dicas, 3.844 cidades).
// Se os textos mudarem, conte de novo antes de atualizar.
const numbers = [
  {
    value: '+100',
    label: 'modelos de mensagem',
    text: 'Para clientes, equipe, fornecedores e parceiros.',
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
