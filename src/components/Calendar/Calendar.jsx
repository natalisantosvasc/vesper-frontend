import { useEffect, useState } from 'react'
import { getHolidays } from '../../utils/holidaysApi.js'
import { countries, DEFAULT_COUNTRY } from '../../utils/countries.js'
import { getCommercialDates, mergeByDate } from '../../utils/commercialDates.js'
import { getBirthdays } from '../../utils/team.js'
import HolidayCard from '../HolidayCard/HolidayCard.jsx'
import Preloader from '../Preloader/Preloader.jsx'
import NothingFound from '../NothingFound/NothingFound.jsx'
import './Calendar.css'

const currentYear = new Date().getFullYear()
const years = [currentYear, currentYear + 1]

function Calendar({ team = [], onCreateMessage }) {
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY)
  const [year, setYear] = useState(currentYear)
  // "key" diz de qual busca é o resultado; se não bate com a escolha atual,
  // ainda está carregando.
  const [result, setResult] = useState({ key: null, holidays: [], error: false })
  const [showHolidays, setShowHolidays] = useState(true)
  const [showCommercial, setShowCommercial] = useState(true)
  const [showBirthdays, setShowBirthdays] = useState(true)

  const searchKey = `${countryCode}-${year}`
  const isLoading = result.key !== searchKey

  // Datas comerciais só existem para o Brasil por enquanto.
  const hasCommercial = countryCode === 'BR'
  const dates = mergeByDate(
    showHolidays ? result.holidays : [],
    hasCommercial && showCommercial ? getCommercialDates(year) : [],
    showBirthdays ? getBirthdays(team, year) : [],
  )

  useEffect(() => {
    let ignore = false
    getHolidays(year, countryCode)
      .then((holidays) => {
        if (!ignore) setResult({ key: searchKey, holidays, error: false })
      })
      .catch(() => {
        if (!ignore) setResult({ key: searchKey, holidays: [], error: true })
      })
    return () => {
      ignore = true
    }
  }, [countryCode, year, searchKey])

  return (
    <main className="calendar">
      <h1 className="calendar__title">Calendário</h1>
      <p className="calendar__subtitle">
        Feriados, datas comerciais e aniversários da sua equipe
      </p>

      <div className="calendar__filters">
        <div className="calendar__countries" role="group" aria-label="País">
          {countries.map((country) => (
            <button
              key={country.code}
              type="button"
              className={
                country.code === countryCode
                  ? 'calendar__chip calendar__chip_active'
                  : 'calendar__chip'
              }
              style={{ '--country-color': country.color }}
              aria-pressed={country.code === countryCode}
              onClick={() => setCountryCode(country.code)}
            >
              {country.flag} {country.name}
            </button>
          ))}
        </div>

        <label className="calendar__year">
          Ano
          <select
            className="calendar__select"
            value={year}
            onChange={(evt) => setYear(Number(evt.target.value))}
          >
            {years.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="calendar__types" role="group" aria-label="Mostrar">
        <label className="calendar__type">
          <input
            type="checkbox"
            checked={showHolidays}
            onChange={(evt) => setShowHolidays(evt.target.checked)}
          />
          Feriados
        </label>
        {hasCommercial && (
          <label className="calendar__type">
            <input
              type="checkbox"
              checked={showCommercial}
              onChange={(evt) => setShowCommercial(evt.target.checked)}
            />
            Datas comerciais
          </label>
        )}
        {team.length > 0 && (
          <label className="calendar__type">
            <input
              type="checkbox"
              checked={showBirthdays}
              onChange={(evt) => setShowBirthdays(evt.target.checked)}
            />
            Aniversários
          </label>
        )}
      </div>

      {isLoading && <Preloader />}

      {!isLoading && result.error && (
        <p className="calendar__error">
          Não foi possível carregar os feriados. Verifique sua conexão e tente de novo.
        </p>
      )}

      {!isLoading && !result.error && dates.length === 0 && <NothingFound />}

      {!isLoading && !result.error && dates.length > 0 && (
        <ul className="calendar__list">
          {dates.map((holiday) => (
            <HolidayCard key={holiday.id} holiday={holiday} onCreateMessage={onCreateMessage} />
          ))}
        </ul>
      )}
    </main>
  )
}

export default Calendar
