import { useState } from 'react'
import { parseBirthday, parseTeamCsv } from '../../utils/team.js'
import Icon from '../Icon/Icon.jsx'
import TemplateModal from '../TemplateModal/TemplateModal.jsx'
import { MAX_FILE_SIZE } from '../../utils/constants.js'
import './TeamSection.css'

function formatBirthday(person) {
  return `${String(person.day).padStart(2, '0')}/${String(person.month).padStart(2, '0')}`
}

// "Equipe (aniversários)": enviar planilha, adicionar e remover pessoas.
function TeamSection({ team, onChange }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [message, setMessage] = useState('')
  const [isTemplateOpen, setIsTemplateOpen] = useState(false)

  // junta sem repetir a mesma pessoa no mesmo dia
  function addPeople(people) {
    const ids = new Set(team.map((person) => person.id))
    onChange([...team, ...people.filter((person) => !ids.has(person.id) && ids.add(person.id))])
  }

  function handleFile(evt) {
    const file = evt.target.files[0]
    evt.target.value = '' // permite enviar o mesmo arquivo de novo
    if (!file) return
    if (file.size > MAX_FILE_SIZE) {
      setMessage('Essa planilha é grande demais. Envie um arquivo .csv com nomes e datas.')
      return
    }
    file
      .text()
      .then((text) => {
        const { people, errors } = parseTeamCsv(text)
        addPeople(people)
        const added = `${people.length} pessoa(s) lida(s) da planilha.`
        setMessage(
          errors.length > 0 ? `${added} Linhas com erro: ${errors.join(', ')}.` : added,
        )
      })
      .catch(() => setMessage('Não foi possível ler esse arquivo.'))
  }

  function handleAdd() {
    const birthday = parseBirthday(date)
    if (!name.trim() || !birthday) {
      setMessage('Preencha o nome e a data no formato DD/MM (ex.: 14/12).')
      return
    }
    const cleanName = name.trim()
    addPeople([{ id: `${cleanName}-${birthday.day}-${birthday.month}`, name: cleanName, ...birthday }])
    setName('')
    setDate('')
    setMessage(`Pronto! ${cleanName} está na equipe.`)
  }

  // Enter nos campos da equipe adiciona a pessoa (e não envia o formulário do negócio)
  function handleKeyDown(evt) {
    if (evt.key === 'Enter') {
      evt.preventDefault()
      handleAdd()
    }
  }

  return (
    <fieldset className="team">
      <legend className="team__title">Equipe (aniversários)</legend>
      <p className="team__count">{team.length} pessoa(s) cadastrada(s)</p>

      <div className="team__actions">
        <button type="button" className="team__template" onClick={() => setIsTemplateOpen(true)}>
          Visualizar modelo de planilha
        </button>
        <label className="team__upload">
          Enviar planilha
          <input
            className="team__file"
            type="file"
            accept=".csv,text/csv"
            onChange={handleFile}
          />
        </label>
      </div>

      <div className="team__add">
        <input
          className="team__input"
          value={name}
          onChange={(evt) => setName(evt.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nome"
          aria-label="Nome"
          maxLength={40}
        />
        <input
          className="team__input team__input_date"
          value={date}
          onChange={(evt) => setDate(evt.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="DD/MM"
          aria-label="Data de aniversário"
          maxLength={10}
        />
        <button type="button" className="team__add-button" onClick={handleAdd}>
          Adicionar pessoa
        </button>
      </div>

      {message && (
        <p className="team__message" role="status">
          {message}
        </p>
      )}

      {team.length > 0 && (
        <ul className="team__list">
          {team.map((person) => (
            <li key={person.id} className="team__person">
              <span className="team__name">{person.name}</span>
              <span className="team__date">{formatBirthday(person)}</span>
              <button
                type="button"
                className="team__remove"
                aria-label={`Remover ${person.name}`}
                onClick={() => onChange(team.filter((item) => item.id !== person.id))}
              >
                <Icon name="close" size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {isTemplateOpen && <TemplateModal onClose={() => setIsTemplateOpen(false)} />}
    </fieldset>
  )
}

export default TeamSection
