import { getCountry } from '../../utils/countries.js'
import { countdownText, daysUntil, formatDate, getBridge, weekdayName } from '../../utils/dates.js'
import { getHolidayTip } from '../../utils/tips.js'
import './HolidayCard.css'

function HolidayCard({ holiday }) {
  const country = getCountry(holiday.countryCode)
  const days = daysUntil(holiday.date)
  const bridge = getBridge(holiday.date)
  const isPast = days < 0

  return (
    <li
      className={isPast ? 'holiday-card holiday-card_past' : 'holiday-card'}
      // a cor do país fica numa variável CSS: no CSS use var(--country-color)
      style={{ '--country-color': country?.color }}
    >
      <p className="holiday-card__country">
        {country?.flag} {country?.name ?? holiday.countryCode}
      </p>
      <h3 className="holiday-card__name">{holiday.localName}</h3>
      <p className="holiday-card__date">
        {formatDate(holiday.date)} · {weekdayName(holiday.date)}
      </p>
      <p className="holiday-card__countdown">{countdownText(days)}</p>
      {bridge && !isPast && <p className="holiday-card__bridge">🌉 {bridge}</p>}
      <p className="holiday-card__tip">💡 {getHolidayTip(holiday, days, bridge)}</p>
    </li>
  )
}

export default HolidayCard
