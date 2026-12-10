import { useEffect, useState } from 'react'
import { getUpcomingHolidays } from '../../utils/holidaysApi.js'
import { DEFAULT_COUNTRY, getCountry } from '../../utils/countries.js'
import { getCommercialDates, mergeByDate } from '../../utils/commercialDates.js'
import { getBirthdays } from '../../utils/team.js'
import { kindLabels, countdownText, daysUntil, formatDate, getBridge } from '../../utils/dates.js'
import { getHolidayTip } from '../../utils/tips.js'
import Preloader from '../Preloader/Preloader.jsx'
import './NextHoliday.css'

// "Sua véspera": a próxima data do país do negócio, com dica.
function NextHoliday({ countryCode = DEFAULT_COUNTRY, team = [], onCreateMessage }) {
  const [result, setResult] = useState({ status: 'loading', holiday: null })
  const country = getCountry(countryCode) ?? getCountry(DEFAULT_COUNTRY)

  useEffect(() => {
    let ignore = false
    getUpcomingHolidays(country.code)
      .then((holidays) => {
        const upcoming = mergeByDate(holidays, upcomingExtras(country.code, team))
        if (!ignore) setResult({ status: 'success', holiday: upcoming[0] ?? null })
      })
      .catch(() => {
        if (!ignore) setResult({ status: 'error', holiday: null })
      })
    return () => {
      ignore = true
    }
  }, [country.code, team])

  const { status, holiday } = result

  return (
    <section className="next-holiday">
      <h2 className="next-holiday__title">Sua véspera</h2>

      {status === 'loading' && <Preloader />}

      {status === 'error' && (
        <p className="next-holiday__message">
          Não foi possível carregar os feriados agora. Tente de novo mais tarde.
        </p>
      )}

      {status === 'success' && !holiday && (
        <p className="next-holiday__message">Nenhum feriado próximo encontrado.</p>
      )}

      {status === 'success' && holiday && (
        <NextHolidayDetails holiday={holiday} flag={country.flag} onCreateMessage={onCreateMessage} />
      )}
    </section>
  )
}

// Datas comerciais (só do Brasil por enquanto) e aniversários, de hoje em diante.
function upcomingExtras(countryCode, team) {
  const year = new Date().getFullYear()
  const commercial =
    countryCode === 'BR' ? [...getCommercialDates(year), ...getCommercialDates(year + 1)] : []
  const birthdays = [...getBirthdays(team, year), ...getBirthdays(team, year + 1)]
  return [...commercial, ...birthdays].filter((item) => daysUntil(item.date) >= 0)
}

function NextHolidayDetails({ holiday, flag, onCreateMessage }) {
  const days = daysUntil(holiday.date)
  // emenda só faz sentido em feriado
  const bridge = holiday.kind === 'holiday' ? getBridge(holiday.date) : null

  return (
    <div className="next-holiday__card">
      <p className="next-holiday__label">
        {kindLabels[holiday.kind]}
      </p>
      <p className="next-holiday__name">
        {holiday.kind === 'birthday' ? '🎂' : flag} {holiday.localName}
      </p>
      <p className="next-holiday__date">{formatDate(holiday.date)}</p>
      <p className="next-holiday__countdown">{countdownText(days)}</p>
      {bridge && <p className="next-holiday__bridge">{bridge}</p>}
      <p className="next-holiday__tip">{getHolidayTip(holiday, days, bridge)}</p>
      <button
        type="button"
        className="next-holiday__button"
        onClick={() => onCreateMessage(holiday)}
      >
        Criar mensagem →
      </button>
    </div>
  )
}

export default NextHoliday
