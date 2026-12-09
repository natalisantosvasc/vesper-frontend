import { useEffect, useState } from 'react'
import { getHolidays } from '../../utils/holidaysApi.js'
import { countries, DEFAULT_COUNTRY } from '../../utils/countries.js'
import HolidayCard from '../HolidayCard/HolidayCard.jsx'
import Preloader from '../Preloader/Preloader.jsx'
import NothingFound from '../NothingFound/NothingFound.jsx'
import './Calendar.css'

const currentYear = new Date().getFullYear()
const years = [currentYear, currentYear + 1]

function Calendar() {
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY)
  const [year, setYear] = useState(currentYear)
  // "key" diz de qual busca é o resultado; se não bate com a escolha atual,
  // ainda está carregando.
  const [result, setResult] = useState({ key: null, holidays: [], error: false })

  const searchKey = `${countryCode}-${year}`
  const isLoading = result.key !== searchKey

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
      <h1 className="calendar__title">Calendário de feriados</h1>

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

      {isLoading && <Preloader />}

      {!isLoading && result.error && (
        <p className="calendar__error">
          Não foi possível carregar os feriados. Verifique sua conexão e tente de novo.
        </p>
      )}

      {!isLoading && !result.error && result.holidays.length === 0 && <NothingFound />}

      {!isLoading && !result.error && result.holidays.length > 0 && (
        <ul className="calendar__list">
          {result.holidays.map((holiday) => (
            <HolidayCard key={holiday.id} holiday={holiday} />
          ))}
        </ul>
      )}
    </main>
  )
}

export default Calendar
