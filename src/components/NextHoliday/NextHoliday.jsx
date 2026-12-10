import { useEffect, useState } from 'react'
import { getUpcomingHolidays } from '../../utils/holidaysApi.js'
import { DEFAULT_COUNTRY, getCountry } from '../../utils/countries.js'
import { getCommercialDates, mergeByDate } from '../../utils/commercialDates.js'
import { countdownText, daysUntil, formatDate, getBridge } from '../../utils/dates.js'
import { getHolidayTip } from '../../utils/tips.js'
import Preloader from '../Preloader/Preloader.jsx'
import './NextHoliday.css'

// "Sua véspera": a próxima data do país do negócio, com dica.
function NextHoliday({ countryCode = DEFAULT_COUNTRY, onCreateMessage }) {
  const [result, setResult] = useState({ status: 'loading', holiday: null })
  const country = getCountry(countryCode) ?? getCountry(DEFAULT_COUNTRY)

  useEffect(() => {
    let ignore = false
    getUpcomingHolidays(country.code)
      .then((holidays) => {
        const upcoming = mergeByDate(holidays, upcomingCommercial(country.code))
        if (!ignore) setResult({ status: 'success', holiday: upcoming[0] ?? null })
      })
      .catch(() => {
        if (!ignore) setResult({ status: 'error', holiday: null })
      })
    return () => {
      ignore = true
    }
  }, [country.code])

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

// Datas comerciais (só do Brasil por enquanto) de hoje em diante.
function upcomingCommercial(countryCode) {
  if (countryCode !== 'BR') return []
  const year = new Date().getFullYear()
  return [...getCommercialDates(year), ...getCommercialDates(year + 1)].filter(
    (item) => daysUntil(item.date) >= 0,
  )
}

function NextHolidayDetails({ holiday, flag, onCreateMessage }) {
  const days = daysUntil(holiday.date)
  // emenda só faz sentido em feriado, não em data comercial
  const bridge = holiday.kind === 'commercial' ? null : getBridge(holiday.date)

  return (
    <div className="next-holiday__card">
      <p className="next-holiday__label">
        {holiday.kind === 'commercial' ? 'Data comercial' : 'Feriado nacional'}
      </p>
      <p className="next-holiday__name">
        {flag} {holiday.localName}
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
