import { useState } from 'react'
import { parseBirthday } from '../../utils/team.js'
import { cleanOwnHolidays } from '../../utils/ownHolidays.js'
import Icon from '../Icon/Icon.jsx'
import Modal from '../Modal/Modal.jsx'
import './CityHolidaysModal.css'

// Feriados que faltam na lista da cidade: a pessoa adiciona e eles voltam todo ano.
function CityHolidaysModal({ business, holidays, onChange, onClose }) {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [message, setMessage] = useState('')

  const { state, city } = business
  const cityHolidays = holidays.filter((item) => item.state === state && item.city === city)

  function handleSubmit(evt) {
    evt.preventDefault()
    const day = parseBirthday(date) // lê DD/MM e confere se a data existe
    if (!name.trim() || !day) {
      setMessage('Preencha o nome e a data no formato DD/MM (ex.: 27/01).')
      return
    }
    const key = `${String(day.month).padStart(2, '0')}-${String(day.day).padStart(2, '0')}`
    if (cityHolidays.some((item) => item.date === key)) {
      setMessage('Você já adicionou um feriado nesse dia.')
      return
    }
    onChange(cleanOwnHolidays([...holidays, { state, city, date: key, name }]))
    setName('')
    setDate('')
    setMessage(`Pronto! ${name.trim()} está no seu calendário.`)
  }

  return (
    <Modal
      title="Adicionar feriado"
      subtitle={`Falta algum feriado de ${city}, ${state}? Adicione aqui e ele aparece todo ano no mesmo dia. Só você vê: fica salvo neste navegador.`}
      onClose={onClose}
    >
      <form className="city-holidays" onSubmit={handleSubmit}>
        <label className="city-holidays__field">
          Nome do feriado
          <input
            className="city-holidays__input"
            value={name}
            onChange={(evt) => setName(evt.target.value)}
            placeholder="Aniversário da cidade"
            maxLength={60}
          />
        </label>
        <label className="city-holidays__field city-holidays__field_date">
          Data
          <input
            className="city-holidays__input"
            value={date}
            onChange={(evt) => setDate(evt.target.value)}
            placeholder="DD/MM"
            maxLength={10}
          />
        </label>
        <button type="submit" className="city-holidays__button">
          Adicionar
        </button>
      </form>

      {message && (
        <p className="city-holidays__message" role="status">
          {message}
        </p>
      )}

      {cityHolidays.length > 0 && (
        <ul className="city-holidays__list">
          {cityHolidays.map((item) => (
            <li key={item.id} className="city-holidays__item">
              <span className="city-holidays__name">{item.name}</span>
              <span className="city-holidays__date">{item.date.split('-').reverse().join('/')}</span>
              <button
                type="button"
                className="city-holidays__remove"
                aria-label={`Remover ${item.name}`}
                onClick={() => onChange(holidays.filter((other) => other.id !== item.id))}
              >
                <Icon name="close" size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  )
}

export default CityHolidaysModal
