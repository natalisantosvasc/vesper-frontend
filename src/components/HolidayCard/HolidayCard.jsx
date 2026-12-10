import { getCountry } from '../../utils/countries.js'
import { countdownText, daysUntil, formatDate, getBridge, kindLabels, weekdayName } from '../../utils/dates.js'
import { useContext } from 'react'
import { getHolidayTip } from '../../utils/tips.js'
import { BusinessContext } from '../../contexts/BusinessContext.js'
import './HolidayCard.css'

function HolidayCard({ holiday, onCreateMessage }) {
  const business = useContext(BusinessContext)
  const country = getCountry(holiday.countryCode)
  const days = daysUntil(holiday.date)
  // emenda só faz sentido em feriado
  const bridge = holiday.kind === 'holiday' ? getBridge(holiday.date) : null
  const isPast = days < 0
  const classes = ['holiday-card', `holiday-card_${holiday.kind}`]
  if (isPast) classes.push('holiday-card_past')

  return (
    <li
      className={classes.join(' ')}
      // a cor do país fica numa variável CSS: no CSS use var(--country-color)
      style={{ '--country-color': country?.color }}
    >
      <div className="holiday-card__top">
        <p className="holiday-card__label">{kindLabels[holiday.kind]}</p>
        {bridge && !isPast && <span className="holiday-card__bridge">Possível emenda</span>}
      </div>
      <h3 className="holiday-card__name">
        {holiday.localName}
      </h3>
      <p className="holiday-card__date">
        {formatDate(holiday.date)} · {weekdayName(holiday.date)} ·{' '}
        <span className="holiday-card__countdown">{countdownText(days)}</span>
      </p>
      {!isPast && <p className="holiday-card__tip">{getHolidayTip(holiday, days, bridge, business.type)}</p>}
      {!isPast && (
        <button
          type="button"
          className="holiday-card__button"
          onClick={() => onCreateMessage(holiday)}
        >
          Criar mensagem
        </button>
      )}
    </li>
  )
}

export default HolidayCard
