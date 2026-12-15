import { weekendOptions } from '../../utils/hours.js'
import './HoursSection.css'

const holidayOptions = [
  { value: false, label: 'Fechar' },
  { value: true, label: 'Abrir' },
]

// Par "Abre às / Fecha às". O period diz de qual horário é (para leitores de tela).
function TimeFields({ period, opensName, closesName, values, onChange }) {
  return (
    <div className="hours__times">
      {[
        { name: opensName, label: 'Abre às' },
        { name: closesName, label: 'Fecha às' },
      ].map((field) => (
        <label key={field.name} className="hours__field">
          {field.label}
          <input
            className="hours__input"
            type="time"
            aria-label={`${period}: ${field.label.toLowerCase()}`}
            value={values[field.name]}
            onChange={(evt) => onChange({ [field.name]: evt.target.value })}
            required
          />
        </label>
      ))}
    </div>
  )
}

// Botões de escolha única (o radio fica escondido; o chip inteiro é clicável).
function Choices({ name, options, selected, onSelect }) {
  return (
    <div className="hours__choices">
      {options.map((option) => (
        <label key={option.label} className="hours__chip">
          <input
            className="hours__radio"
            type="radio"
            name={name}
            checked={selected === option.value}
            onChange={() => onSelect(option.value)}
          />
          {option.label}
        </label>
      ))}
    </div>
  )
}

// Horários do negócio: segunda a sexta, fim de semana e feriados.
function HoursSection({ values, onChange }) {
  return (
    <section className="hours" aria-label="Horário de funcionamento">
      <h3 className="hours__title">Horário de funcionamento</h3>

      <fieldset className="hours__group">
        <legend className="hours__legend">Segunda a sexta</legend>
        <TimeFields
          period="Segunda a sexta"
          opensName="opensAt"
          closesName="closesAt"
          values={values}
          onChange={onChange}
        />
      </fieldset>

      <fieldset className="hours__group">
        <legend className="hours__legend">Fim de semana</legend>
        <Choices
          name="weekendDays"
          options={weekendOptions}
          selected={values.weekendDays}
          onSelect={(weekendDays) => onChange({ weekendDays })}
        />
        {values.weekendDays !== 'none' && (
          <TimeFields
            period="Fim de semana"
            opensName="weekendOpensAt"
            closesName="weekendClosesAt"
            values={values}
            onChange={onChange}
          />
        )}
      </fieldset>

      <fieldset className="hours__group">
        <legend className="hours__legend">Nos feriados, o negócio costuma</legend>
        <Choices
          name="opensOnHolidays"
          options={holidayOptions}
          selected={values.opensOnHolidays}
          onSelect={(opensOnHolidays) => onChange({ opensOnHolidays })}
        />
        {values.opensOnHolidays && (
          <TimeFields
            period="Feriados"
            opensName="holidayOpensAt"
            closesName="holidayClosesAt"
            values={values}
            onChange={onChange}
          />
        )}
      </fieldset>
    </section>
  )
}

export default HoursSection
