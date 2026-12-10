import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getUpcomingHolidays } from '../../utils/holidaysApi.js'
import { DEFAULT_COUNTRY, getCountry } from '../../utils/countries.js'
import { getCommercialDates, mergeByDate } from '../../utils/commercialDates.js'
import { getBirthdays } from '../../utils/team.js'
import { countdownText, daysUntil, formatDate, getBridge, kindLabels, weekdayName } from '../../utils/dates.js'
import { getHolidayTip } from '../../utils/tips.js'
import Preloader from '../Preloader/Preloader.jsx'
import './NextHoliday.css'

// Datas comerciais (só do Brasil por enquanto) e aniversários, de hoje em diante.
function upcomingExtras(countryCode, team) {
  const year = new Date().getFullYear()
  const commercial =
    countryCode === 'BR' ? [...getCommercialDates(year), ...getCommercialDates(year + 1)] : []
  const birthdays = [...getBirthdays(team, year), ...getBirthdays(team, year + 1)]
  return [...commercial, ...birthdays].filter((item) => daysUntil(item.date) >= 0)
}

// "Sua véspera": cartões com o que vem por aí para o negócio.
function NextHoliday({ countryCode = DEFAULT_COUNTRY, team = [], onCreateMessage, onOpenBusiness }) {
  const [result, setResult] = useState({ status: 'loading', dates: [] })
  const country = getCountry(countryCode) ?? getCountry(DEFAULT_COUNTRY)

  useEffect(() => {
    let ignore = false
    getUpcomingHolidays(country.code)
      .then((holidays) => {
        const dates = mergeByDate(holidays, upcomingExtras(country.code, team))
        if (!ignore) setResult({ status: 'success', dates })
      })
      .catch(() => {
        if (!ignore) setResult({ status: 'error', dates: [] })
      })
    return () => {
      ignore = true
    }
  }, [country.code, team])

  const { status, dates } = result
  const nextDate = dates.find((item) => item.kind !== 'birthday')
  const bridgeHoliday = dates.find((item) => item.kind === 'holiday' && getBridge(item.date))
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
            <li className={`next-holiday__card next-holiday__card_${nextDate.kind}`}>
              <span className="next-holiday__icon" aria-hidden="true">
                {nextDate.kind === 'commercial' ? '🛍️' : '📅'}
              </span>
              <p className="next-holiday__label">{kindLabels[nextDate.kind]}</p>
              <h3 className="next-holiday__name">{nextDate.localName}</h3>
              <p className="next-holiday__date">
                {formatDate(nextDate.date)} · {weekdayName(nextDate.date)}
              </p>
              <p className="next-holiday__countdown">{countdownText(daysUntil(nextDate.date))}</p>
              <p className="next-holiday__tip">
                {getHolidayTip(nextDate, daysUntil(nextDate.date), null)}
              </p>
              <button
                type="button"
                className="next-holiday__action"
                onClick={() => onCreateMessage(nextDate)}
              >
                Criar mensagem →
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
                🌉
              </span>
              <p className="next-holiday__label">Alerta</p>
              <h3 className="next-holiday__name">Possível emenda</h3>
              <p className="next-holiday__tip">
                {bridgeHoliday.localName} cai numa {weekdayName(bridgeHoliday.date)} (
                {formatDate(bridgeHoliday.date)}). Planeje a escala da equipe.
              </p>
              <Link to="/calendario" className="next-holiday__action">
                Ver no calendário →
              </Link>
            </li>
          )}

          <li className="next-holiday__card next-holiday__card_birthday">
            <span className="next-holiday__icon" aria-hidden="true">
              🎂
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
                  Mandar parabéns →
                </button>
              </>
            ) : (
              <>
                <h3 className="next-holiday__name">Cadastre sua equipe</h3>
                <p className="next-holiday__tip">
                  Envie uma planilha e o Vésper lembra você de cada aniversário.
                </p>
                <button type="button" className="next-holiday__action" onClick={onOpenBusiness}>
                  Cadastrar equipe →
                </button>
              </>
            )}
          </li>

          <li className="next-holiday__card next-holiday__card_weather">
            <span className="next-holiday__icon" aria-hidden="true">
              🌦️
            </span>
            <span className="next-holiday__badge">Em breve</span>
            <p className="next-holiday__label">Clima</p>
            <h3 className="next-holiday__name">Previsão da semana</h3>
            <p className="next-holiday__tip">Dicas para o seu negócio conforme o tempo.</p>
            <Link to="/clima" className="next-holiday__action">
              Saiba mais →
            </Link>
          </li>
        </ul>
      )}
    </section>
  )
}

export default NextHoliday
