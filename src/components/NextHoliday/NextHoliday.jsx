import { useEffect, useState } from 'react'
import { getUpcomingHolidays } from '../../utils/holidaysApi.js'
import { DEFAULT_COUNTRY, getCountry } from '../../utils/countries.js'
import { countdownText, daysUntil, formatDate, getBridge } from '../../utils/dates.js'
import { getHolidayTip } from '../../utils/tips.js'
import Preloader from '../Preloader/Preloader.jsx'
import './NextHoliday.css'

// "Sua véspera": o próximo feriado do país do negócio, com dica.
function NextHoliday() {
  const [result, setResult] = useState({ status: 'loading', holiday: null })
  const country = getCountry(DEFAULT_COUNTRY)

  useEffect(() => {
    let ignore = false
    getUpcomingHolidays(country.code)
      .then((holidays) => {
        if (!ignore) setResult({ status: 'success', holiday: holidays[0] ?? null })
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
        <NextHolidayDetails holiday={holiday} flag={country.flag} />
      )}
    </section>
  )
}

function NextHolidayDetails({ holiday, flag }) {
  const days = daysUntil(holiday.date)
  const bridge = getBridge(holiday.date)

  return (
    <div className="next-holiday__card">
      <p className="next-holiday__label">Próxima data</p>
      <p className="next-holiday__name">
        {flag} {holiday.localName}
      </p>
      <p className="next-holiday__date">{formatDate(holiday.date)}</p>
      <p className="next-holiday__countdown">{countdownText(days)}</p>
      {bridge && <p className="next-holiday__bridge">{bridge}</p>}
      <p className="next-holiday__tip">{getHolidayTip(holiday, days, bridge)}</p>
    </div>
  )
}

export default NextHoliday
