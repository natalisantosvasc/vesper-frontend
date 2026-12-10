import { useState } from 'react'
import Modal from '../Modal/Modal.jsx'
import TeamSection from '../TeamSection/TeamSection.jsx'
import DataBackup from '../DataBackup/DataBackup.jsx'
import { allCountries } from '../../utils/countries.js'
import { businessTypes, serviceModes } from '../../utils/business.js'
import './BusinessModal.css'

// "Meu negócio": os dados usados para preencher as mensagens.
function BusinessModal({ business, team, onSave, onTeamChange, onRestore, onClose }) {
  const [values, setValues] = useState(business)

  function handleChange(evt) {
    const { name, value } = evt.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  function toggleMode(value) {
    setValues((prev) => ({
      ...prev,
      serviceModes: prev.serviceModes.includes(value)
        ? prev.serviceModes.filter((item) => item !== value)
        : [...prev.serviceModes, value],
    }))
  }

  function handleSubmit(evt) {
    evt.preventDefault()
    onSave({ ...values, name: values.name.trim(), city: values.city.trim() })
  }

  return (
    <Modal
      title="Meu negócio"
      subtitle="Usamos esses dados para preencher as mensagens."
      onClose={onClose}
    >
      <form className="business-form" onSubmit={handleSubmit}>
        <label className="business-form__field">
          Nome do negócio
          <input
            className="business-form__input"
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Padaria Pão Quente"
            maxLength={60}
            required
          />
        </label>

        <label className="business-form__field">
          O que o seu negócio faz?
          <select
            className="business-form__input"
            name="type"
            value={values.type}
            onChange={handleChange}
          >
            {businessTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <span className="business-form__help">
            Assim as dicas de clima e de datas ficam certas para você.
          </span>
        </label>

        <fieldset className="business-form__group">
          <legend className="business-form__legend">
            Como você atende? (pode marcar mais de um)
          </legend>
          {serviceModes.map((mode) => (
            <label key={mode.value} className="business-form__chip">
              <input
                className="business-form__radio"
                type="checkbox"
                checked={values.serviceModes.includes(mode.value)}
                onChange={() => toggleMode(mode.value)}
              />
              {mode.label}
            </label>
          ))}
        </fieldset>

        <div className="business-form__row">
          <label className="business-form__field">
            País
            <select
              className="business-form__input"
              name="countryCode"
              value={values.countryCode}
              onChange={handleChange}
            >
              {allCountries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </label>
          <label className="business-form__field">
            Cidade
            <input
              className="business-form__input"
              name="city"
              value={values.city}
              onChange={handleChange}
              placeholder="São Paulo"
              maxLength={60}
            />
          </label>
        </div>

        <div className="business-form__row">
          <label className="business-form__field">
            Abre às
            <input
              className="business-form__input"
              type="time"
              name="opensAt"
              value={values.opensAt}
              onChange={handleChange}
              required
            />
          </label>
          <label className="business-form__field">
            Fecha às
            <input
              className="business-form__input"
              type="time"
              name="closesAt"
              value={values.closesAt}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <fieldset className="business-form__group">
          <legend className="business-form__legend">Nos feriados, o negócio costuma</legend>
          {[
            { value: false, label: 'Fechar' },
            { value: true, label: 'Abrir' },
          ].map((option) => (
            <label key={option.label} className="business-form__chip">
              <input
                className="business-form__radio"
                type="radio"
                name="opensOnHolidays"
                checked={values.opensOnHolidays === option.value}
                onChange={() => setValues((prev) => ({ ...prev, opensOnHolidays: option.value }))}
              />
              {option.label}
            </label>
          ))}
        </fieldset>

        <TeamSection team={team} onChange={onTeamChange} />

        <div className="business-form__buttons">
          <button type="button" className="business-form__cancel" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="business-form__save">
            Salvar
          </button>
        </div>

        <DataBackup onRestore={onRestore} />
      </form>
    </Modal>
  )
}

export default BusinessModal
