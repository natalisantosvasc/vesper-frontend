import { useEffect, useState } from 'react'
import { getHolidays } from '../../utils/holidaysApi.js'
import { countries, moreCountries, DEFAULT_COUNTRY, getCountry } from '../../utils/countries.js'
import { getCommercialDates, mergeByDate } from '../../utils/commercialDates.js'
import { getBirthdays } from '../../utils/team.js'
import CalendarMonth from '../CalendarMonth/CalendarMonth.jsx'
import HolidayList from '../HolidayList/HolidayList.jsx'
import Preloader from '../Preloader/Preloader.jsx'
import { CARDS_PER_PAGE } from '../../utils/constants.js'
import { daysUntil } from '../../utils/dates.js'
import Icon from '../Icon/Icon.jsx'
import './Calendar.css'

const today = new Date()
const currentYear = today.getFullYear()
const years = [currentYear, currentYear + 1]

// No ano atual começa no mês de hoje; nos outros, em janeiro.
function firstMonth(year) {
  return year === currentYear ? today.getMonth() : 0
}

function Calendar({ team = [], onCreateMessage, onOpenBusiness }) {
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY)
  const [year, setYear] = useState(currentYear)
  const [month, setMonth] = useState(firstMonth(currentYear))
  const [view, setView] = useState('month') // 'month' (grade) ou 'list' (Ano: todas as datas do ano)
  // "key" diz de qual busca é o resultado; se não bate com a escolha atual,
  // ainda está carregando.
  const [result, setResult] = useState({
    key: null,
    countryCode,
    year,
    holidays: [],
    error: false,
  })
  const [show, setShow] = useState({ holiday: true, commercial: true, birthday: true })

  const isOtherCountry = !countries.some((item) => item.code === countryCode)
  const searchKey = `${countryCode}-${year}`
  const isLoading = result.key !== searchKey
  // Só mostra o "carregando" na primeira vez. Depois, o calendário continua na tela
  // com as datas anteriores (meio apagadas) até as novas chegarem.
  const isFirstLoad = result.key === null
  const shownCountry = getCountry(result.countryCode)

  useEffect(() => {
    let ignore = false
    getHolidays(year, countryCode)
      .then((holidays) => {
        if (!ignore) setResult({ key: searchKey, countryCode, year, holidays, error: false })
      })
      .catch(() => {
        if (!ignore) setResult({ key: searchKey, countryCode, year, holidays: [], error: true })
      })
    return () => {
      ignore = true
    }
  }, [countryCode, year, searchKey])

  // Datas comerciais só existem para o Brasil por enquanto.
  const hasCommercial = result.countryCode === 'BR'
  const dates = mergeByDate(
    show.holiday ? result.holidays.map((item) => ({ ...item, color: shownCountry.color })) : [],
    hasCommercial && show.commercial ? getCommercialDates(result.year) : [],
    show.birthday ? getBirthdays(team, result.year) : [],
  )
  // visão Ano: primeiro as datas que ainda vêm; depois, as que já passaram
  const upcomingDates = dates.filter((item) => daysUntil(item.date) >= 0)
  const pastDates = dates.filter((item) => daysUntil(item.date) < 0)
  const filtersKey = `${searchKey}-${show.holiday}-${show.commercial}-${show.birthday}`
  const monthKey = String(month + 1).padStart(2, '0')
  const monthDates = dates.filter((item) => item.date.slice(5, 7) === monthKey)
  const monthName = new Date(year, month, 1).toLocaleDateString('pt-BR', { month: 'long' })

  const typeFilters = [
    { key: 'holiday', label: 'Feriados', visible: true },
    { key: 'commercial', label: 'Datas comerciais', visible: hasCommercial },
    { key: 'birthday', label: 'Aniversários', visible: team.length > 0 },
  ]

  function handleYearChange(evt) {
    const newYear = Number(evt.target.value)
    setYear(newYear)
    setMonth(firstMonth(newYear))
  }

  return (
    <main className="calendar">
      <h1 className="calendar__title">Calendário</h1>
      <p className="calendar__subtitle">Feriados, datas comerciais e aniversários da sua equipe</p>

      <div className="calendar__filters">
        <div className="calendar__country-picker">
          <div className="calendar__countries" role="group" aria-label="País">
            {countries.map((item) => (
              <button
                key={item.code}
                type="button"
                className={
                  item.code === countryCode
                    ? 'calendar__chip calendar__chip_active'
                    : 'calendar__chip'
                }
                style={{ '--country-color': item.color }}
                aria-pressed={item.code === countryCode}
                onClick={() => setCountryCode(item.code)}
              >
                <span className="calendar__dot" aria-hidden="true" />
                {item.name}
              </button>
            ))}
          </div>
          <label className={isOtherCountry ? 'calendar__more calendar__more_active' : 'calendar__more'}>
            <span className="visually-hidden">Mais países</span>
            <Icon name="globe" size={18} className="calendar__more-icon" />
            <select
              className={
                isOtherCountry
                  ? 'calendar__select calendar__select_country calendar__select_active'
                  : 'calendar__select calendar__select_country'
              }
              value={isOtherCountry ? countryCode : ''}
              onChange={(evt) => evt.target.value && setCountryCode(evt.target.value)}
            >
              <option value="">Mais países</option>
              {moreCountries.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.name}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" size={16} className="calendar__more-arrow" />
          </label>
        </div>

        <div className="calendar__controls">
          <label className="calendar__year">
            <span className="visually-hidden">Ano</span>
            <select className="calendar__select" value={year} onChange={handleYearChange}>
              {years.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <div className="calendar__views" role="group" aria-label="Visualização">
            {[
              { value: 'month', label: 'Mês' },
              { value: 'list', label: 'Ano' },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                className={
                  view === option.value ? 'calendar__view calendar__view_active' : 'calendar__view'
                }
                aria-pressed={view === option.value}
                onClick={() => setView(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="calendar__types" role="group" aria-label="Mostrar">
        {typeFilters
          .filter((filter) => filter.visible)
          .map((filter) => (
            <label key={filter.key} className="calendar__type">
              <input
                className="calendar__checkbox"
                type="checkbox"
                checked={show[filter.key]}
                onChange={(evt) => setShow({ ...show, [filter.key]: evt.target.checked })}
              />
              {filter.label}
            </label>
          ))}
      </div>

      {isFirstLoad && <Preloader />}

      {!isFirstLoad && result.error && (
        <p className="calendar__error">
          Não foi possível carregar os feriados. Verifique sua conexão e tente de novo.
        </p>
      )}

      {!isFirstLoad && !result.error && view === 'month' && (
        <div
          className={
            isLoading ? 'calendar__month-view calendar__results_loading' : 'calendar__month-view'
          }
          aria-busy={isLoading}
        >
          <CalendarMonth
            year={year}
            month={month}
            dates={dates}
            onPrev={month > 0 ? () => setMonth(month - 1) : null}
            onNext={month < 11 ? () => setMonth(month + 1) : null}
          />
          <section className="calendar__side">
            <h2 className="calendar__side-title">Datas de {monthName}</h2>
            <HolidayList
              holidays={monthDates}
              emptyText="Nenhuma data neste mês."
              onCreateMessage={onCreateMessage}
            />
          </section>
        </div>
      )}

      {!isFirstLoad && !result.error && view === 'list' && (
        <div
          className={
            isLoading ? 'calendar__list-view calendar__results_loading' : 'calendar__list-view'
          }
          aria-busy={isLoading}
        >
          {/* a key faz a lista voltar para as 3 primeiras quando a busca ou os filtros mudam */}
          {(upcomingDates.length > 0 || pastDates.length === 0) && (
            <section className="calendar__group">
              <h2 className="calendar__side-title">Próximas datas</h2>
              <HolidayList
                key={filtersKey}
                holidays={upcomingDates}
                emptyText="Nenhuma data encontrada para essa busca."
                onCreateMessage={onCreateMessage}
                pageSize={CARDS_PER_PAGE}
                isGrid
              />
            </section>
          )}
          {pastDates.length > 0 && (
            <section className="calendar__group">
              <h2 className="calendar__side-title">Já passaram</h2>
              <HolidayList
                key={filtersKey}
                holidays={pastDates}
                onCreateMessage={onCreateMessage}
                pageSize={CARDS_PER_PAGE}
                isGrid
              />
            </section>
          )}
        </div>
      )}

      <section className="calendar__team">
        <div>
          <h2 className="calendar__team-title">Aniversários da equipe</h2>
          <p className="calendar__team-text">
            {team.length > 0
              ? `${team.length} pessoa(s) cadastrada(s). Os aniversários aparecem em rosa no calendário.`
              : 'Envie uma planilha com nomes e datas e o Vésper lembra você de cada aniversário.'}
          </p>
        </div>
        <button type="button" className="calendar__team-button" onClick={onOpenBusiness}>
          {team.length > 0 ? 'Editar equipe' : 'Cadastrar equipe'}
        </button>
      </section>
    </main>
  )
}

export default Calendar
