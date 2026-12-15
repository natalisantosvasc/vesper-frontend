import { useEffect, useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { getUpcomingHolidays } from '../../utils/holidaysApi.js'
import { DEFAULT_COUNTRY, getCountry } from '../../utils/countries.js'
import { getCommercialDates, mergeByDate } from '../../utils/commercialDates.js'
import { getBirthdays } from '../../utils/team.js'
import {
  countdownText,
  daysUntil,
  formatDate,
  getBridge,
  getDateType,
  typeLabels,
  weekdayName,
} from '../../utils/dates.js'
import { getLocalHolidays, joinHolidays } from '../../utils/localHolidays.js'
import { useCity } from '../../hooks/useCity.js'
import { getHolidayTip } from '../../utils/tips.js'
import { BusinessContext } from '../../contexts/BusinessContext.js'
import Preloader from '../Preloader/Preloader.jsx'
import Icon from '../Icon/Icon.jsx'
import './NextHoliday.css'

// Datas comerciais e aniversários, de hoje em diante.
function upcomingExtras(countryCode, team) {
  const year = new Date().getFullYear()
  const commercial = [
    ...getCommercialDates(year, countryCode),
    ...getCommercialDates(year + 1, countryCode),
  ]
  const birthdays = [...getBirthdays(team, year), ...getBirthdays(team, year + 1)]
  return [...commercial, ...birthdays].filter((item) => daysUntil(item.date) >= 0)
}

// "Sua véspera": cartões com o que vem por aí para o negócio.
function NextHoliday({
  countryCode = DEFAULT_COUNTRY,
  team = [],
  ownHolidays = [],
  onCreateMessage,
  onOpenBusiness,
}) {
  const business = useContext(BusinessContext)
  const city = useCity(business)
  const [result, setResult] = useState({ status: 'loading', holidays: [] })
  const country = getCountry(countryCode) ?? getCountry(DEFAULT_COUNTRY)

  useEffect(() => {
    let ignore = false
    getUpcomingHolidays(country.code)
      .then((holidays) => {
        if (!ignore) setResult({ status: 'success', holidays })
      })
      .catch(() => {
        if (!ignore) setResult({ status: 'error', holidays: [] })
      })
    return () => {
      ignore = true
    }
  }, [country.code])

  const { status, holidays } = result
  const year = new Date().getFullYear()
  const localHolidays = [year, year + 1]
    .flatMap((item) => getLocalHolidays(item, business, city.data, ownHolidays))
    .filter((item) => daysUntil(item.date) >= 0)
  const dates = mergeByDate(
    joinHolidays(holidays, localHolidays),
    upcomingExtras(country.code, team),
  )
  const nextDate = dates.find((item) => item.kind !== 'birthday')
  const bridgeHoliday = dates.find((item) => getBridge(item))
  const birthday = dates.find((item) => item.kind === 'birthday')

  return (
    <section className="next-holiday">
      <h2 className="next-holiday__title">Sua véspera</h2>
      <p className="next-holiday__subtitle">O que vem por aí para o seu negócio</p>

      {status === 'loading' && <Preloader />}

      {status === 'error' && (
        <p className="next-holiday__message">
          Não foi possível carregar os feriados agora. Tente de novo mais tarde.
        </p>
      )}

      {status === 'success' && (
        <ul className="next-holiday__cards">
          {nextDate ? (
            <li className={`next-holiday__card next-holiday__card_${getDateType(nextDate)}`}>
              <span className="next-holiday__icon" aria-hidden="true">
                <Icon name={nextDate.kind === 'commercial' ? 'bag' : 'calendar'} />
              </span>
              <p className="next-holiday__label">{typeLabels[getDateType(nextDate)]}</p>
              <h3 className="next-holiday__name">{nextDate.localName}</h3>
              <p className="next-holiday__date">
                {formatDate(nextDate.date)} · {weekdayName(nextDate.date)}
              </p>
              <p className="next-holiday__countdown">{countdownText(daysUntil(nextDate.date))}</p>
              <p className="next-holiday__tip">
                {getHolidayTip(nextDate, daysUntil(nextDate.date), null, business)}
              </p>
              <button
                type="button"
                className="next-holiday__action"
                onClick={() => onCreateMessage(nextDate)}
              >
                Criar mensagem <Icon name="arrow" size={18} />
              </button>
            </li>
          ) : (
            <li className="next-holiday__card">
              <p className="next-holiday__message">Nenhuma data próxima encontrada.</p>
            </li>
          )}

          {bridgeHoliday && (
            <li className="next-holiday__card next-holiday__card_bridge">
              <span className="next-holiday__icon" aria-hidden="true">
                <Icon name="bridge" />
              </span>
              <p className="next-holiday__label">Alerta</p>
              <h3 className="next-holiday__name">Possível emenda</h3>
              <p className="next-holiday__tip">
                {bridgeHoliday.localName} cai numa {weekdayName(bridgeHoliday.date)} (
                {formatDate(bridgeHoliday.date)}). Planeje a escala da equipe.
              </p>
              <Link to="/calendario" className="next-holiday__action">
                Ver no calendário <Icon name="arrow" size={18} />
              </Link>
            </li>
          )}

          <li className="next-holiday__card next-holiday__card_birthday">
            <span className="next-holiday__icon" aria-hidden="true">
              <Icon name="gift" />
            </span>
            <p className="next-holiday__label">Aniversários</p>
            {birthday ? (
              <>
                <h3 className="next-holiday__name">{birthday.person}</h3>
                <p className="next-holiday__date">{formatDate(birthday.date)}</p>
                <p className="next-holiday__countdown">
                  {countdownText(daysUntil(birthday.date))}
                </p>
                <button
                  type="button"
                  className="next-holiday__action"
                  onClick={() => onCreateMessage(birthday)}
                >
                  Mandar parabéns <Icon name="arrow" size={18} />
                </button>
              </>
            ) : (
              <>
                <h3 className="next-holiday__name">Cadastre sua equipe</h3>
                <p className="next-holiday__tip">
                  Envie uma planilha e o Vésper lembra você de cada aniversário.
                </p>
                <button type="button" className="next-holiday__action" onClick={onOpenBusiness}>
                  Cadastrar equipe <Icon name="arrow" size={18} />
                </button>
              </>
            )}
          </li>

          <li className="next-holiday__card next-holiday__card_weather">
            <span className="next-holiday__icon" aria-hidden="true">
              <Icon name="cloud-sun" />
            </span>
            <p className="next-holiday__label">Clima</p>
            <h3 className="next-holiday__name">Previsão da semana</h3>
            <p className="next-holiday__tip">
              Chuva, calor ou frio: veja o tempo e as dicas para o seu negócio.
            </p>
            <Link to="/clima" className="next-holiday__action">
              Ver previsão <Icon name="arrow" size={18} />
            </Link>
          </li>
        </ul>
      )}
    </section>
  )
}

export default NextHoliday
