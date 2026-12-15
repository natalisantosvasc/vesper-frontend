import { useState } from 'react'
import Modal from '../Modal/Modal.jsx'
import CityFields from '../CityFields/CityFields.jsx'
import HoursSection from '../HoursSection/HoursSection.jsx'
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

  // trocou o país: a cidade antiga não vale mais
  function handleCountryChange(evt) {
    setValues((prev) => ({ ...prev, countryCode: evt.target.value, state: '', city: '' }))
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
              onChange={handleCountryChange}
            >
              {allCountries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </label>
          {values.countryCode !== 'BR' && (
            <label className="business-form__field">
              Cidade
              <input
                className="business-form__input"
                name="city"
                value={values.city}
                onChange={handleChange}
                maxLength={60}
              />
            </label>
          )}
        </div>

        {values.countryCode === 'BR' && (
          <CityFields
            state={values.state}
            city={values.city}
            onChange={(changes) => setValues((prev) => ({ ...prev, ...changes }))}
          />
        )}

        <HoursSection
          values={values}
          onChange={(changes) => setValues((prev) => ({ ...prev, ...changes }))}
        />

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
