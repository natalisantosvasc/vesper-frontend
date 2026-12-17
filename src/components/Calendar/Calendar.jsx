import { useEffect, useState } from 'react'
import { getHolidays } from '../../utils/holidaysApi.js'
import {
  allCountries,
  getCountry,
  loadPickedCountries,
  savePickedCountries,
} from '../../utils/countries.js'
import { getLocalHolidays, joinHolidays } from '../../utils/localHolidays.js'
import { getCommercialDates, hasCommercialDates, mergeByDate } from '../../utils/commercialDates.js'
import { getBirthdays } from '../../utils/team.js'
import { useCity } from '../../hooks/useCity.js'
import CalendarMonth from '../CalendarMonth/CalendarMonth.jsx'
import CityHolidaysModal from '../CityHolidaysModal/CityHolidaysModal.jsx'
import HolidayList from '../HolidayList/HolidayList.jsx'
import LocalHolidaysNote from '../LocalHolidaysNote/LocalHolidaysNote.jsx'
import Preloader from '../Preloader/Preloader.jsx'
import { CARDS_PER_PAGE, DEFAULT_COUNTRY } from '../../utils/constants.js'
import { daysUntil, getDateType } from '../../utils/dates.js'
import Icon from '../Icon/Icon.jsx'
import './Calendar.css'

const today = new Date()
const currentYear = today.getFullYear()
const years = [currentYear, currentYear + 1]

// No ano atual começa no mês de hoje; nos outros, em janeiro.
function firstMonth(year) {
  return year === currentYear ? today.getMonth() : 0
}

function Calendar({
  business,
  team = [],
  ownHolidays,
  onOwnHolidaysChange,
  onCreateMessage,
  onOpenBusiness,
}) {
  // abre no país do "Meu negócio"; se não for o Brasil, ele também fica fixo ao lado do Brasil
  const homeCountry = business.countryCode
  const [countryCode, setCountryCode] = useState(homeCountry)
  // países que a pessoa adicionou ao lado do Brasil
  const [pickedCountries, setPickedCountries] = useState(loadPickedCountries)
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
  // tipos de data que a pessoa desmarcou
  const [hiddenTypes, setHiddenTypes] = useState([])
  const [isCityModalOpen, setIsCityModalOpen] = useState(false)
  const city = useCity(business)

  const fixedCountries = [...new Set([DEFAULT_COUNTRY, homeCountry])]
  const shownCountries = [...new Set([...fixedCountries, ...pickedCountries])]

  const searchKey = `${countryCode}-${year}`
  const isLoading = result.key !== searchKey
  // Só mostra o "carregando" na primeira vez. Depois, o calendário continua na tela
  // com as datas anteriores (meio apagadas) até as novas chegarem.
  const isFirstLoad = result.key === null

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

  // Feriados estaduais e municipais: só no calendário do Brasil, conforme a cidade
  // do "Meu negócio".
  const isBrazil = result.countryCode === 'BR'
  const hasCity = isBrazil && city.status !== 'none'
  const localHolidays = hasCity
    ? getLocalHolidays(result.year, business, city.data, ownHolidays)
    : []
  const dates = mergeByDate(
    joinHolidays(result.holidays, localHolidays),
    getCommercialDates(result.year, result.countryCode),
    getBirthdays(team, result.year),
  ).filter((item) => !hiddenTypes.includes(getDateType(item)))
  // visão Ano: primeiro as datas que ainda vêm; depois, as que já passaram
  const upcomingDates = dates.filter((item) => daysUntil(item.date) >= 0)
  const pastDates = dates.filter((item) => daysUntil(item.date) < 0)
  const filtersKey = `${searchKey}-${hiddenTypes.join()}`
  const monthKey = String(month + 1).padStart(2, '0')
  const monthDates = dates.filter((item) => item.date.slice(5, 7) === monthKey)
  const monthName = new Date(year, month, 1).toLocaleDateString('pt-BR', { month: 'long' })

  const typeFilters = [
    { key: 'national', label: 'Feriados nacionais', visible: true },
    { key: 'state', label: 'Feriados estaduais', visible: hasCity },
    { key: 'city', label: 'Feriados municipais', visible: hasCity },
    { key: 'optional', label: 'Pontos facultativos', visible: isBrazil },
    {
      key: 'commercial',
      label: 'Datas comerciais',
      visible: hasCommercialDates(result.countryCode),
    },
    { key: 'birthday', label: 'Aniversários', visible: team.length > 0 },
  ]

  function toggleType(type) {
    setHiddenTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type],
    )
  }

  function updatePickedCountries(codes) {
    setPickedCountries(codes)
    savePickedCountries(codes)
  }

  function handleAddCountry(evt) {
    const code = evt.target.value
    updatePickedCountries([...pickedCountries, code])
    setCountryCode(code)
  }

  // tirou o país que estava aberto: volta para o país do negócio
  function handleRemoveCountry(code) {
    updatePickedCountries(pickedCountries.filter((item) => item !== code))
    if (code === countryCode) setCountryCode(homeCountry)
  }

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
        <div className="calendar__country-picker" role="group" aria-label="País">
          {shownCountries.map((code) => {
            const isFixed = fixedCountries.includes(code)
            const { name } = getCountry(code)
            const classes = ['calendar__country']
            if (code === countryCode) classes.push('calendar__country_active')
            if (isFixed) classes.push('calendar__country_fixed')
            return (
              <div key={code} className={classes.join(' ')}>
                <button
                  type="button"
                  className="calendar__country-button"
                  aria-pressed={code === countryCode}
                  onClick={() => setCountryCode(code)}
                >
                  {name}
                </button>
                {!isFixed && (
                  <button
                    type="button"
                    className="calendar__country-remove"
                    aria-label={`Remover ${name}`}
                    title={`Remover ${name}`}
                    onClick={() => handleRemoveCountry(code)}
                  >
                    <Icon name="close" size={14} />
                  </button>
                )}
              </div>
            )
          })}
          <label className="calendar__more">
            <span className="visually-hidden">Mais países</span>
            <Icon name="globe" size={18} className="calendar__more-icon" />
            {/* volta sempre para "Mais países": o escolhido aparece ao lado do Brasil */}
            <select
              className="calendar__select calendar__select_country"
              value=""
              onChange={handleAddCountry}
            >
              <option value="" disabled>
                Mais países
              </option>
              {allCountries
                .filter(({ code }) => !shownCountries.includes(code))
                .map((item) => (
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
            <label
              key={filter.key}
              className={`calendar__type calendar__type_${filter.key}`}
            >
              <input
                className="calendar__checkbox"
                type="checkbox"
                checked={!hiddenTypes.includes(filter.key)}
                onChange={() => toggleType(filter.key)}
              />
              {filter.label}
            </label>
          ))}
      </div>

      {/* a cidade só é pedida para quem tem o negócio no Brasil */}
      {isBrazil && homeCountry === DEFAULT_COUNTRY && (
        <LocalHolidaysNote
          business={business}
          city={city}
          onOpenBusiness={onOpenBusiness}
          onOpenCityHolidays={() => setIsCityModalOpen(true)}
        />
      )}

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

      {isCityModalOpen && (
        <CityHolidaysModal
          business={business}
          holidays={ownHolidays}
          onChange={onOwnHolidaysChange}
          onClose={() => setIsCityModalOpen(false)}
        />
      )}
    </main>
  )
}

export default Calendar
