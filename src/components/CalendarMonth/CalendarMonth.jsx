import { parseDate } from '../../utils/dates.js'
import Icon from '../Icon/Icon.jsx'
import './CalendarMonth.css'

const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

function toKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

// Grade de um mês (month: 0 = janeiro). Os dias com datas ganham cor pelo tipo.
function CalendarMonth({ year, month, dates, onPrev, onNext }) {
  const label = parseDate(toKey(year, month, 1)).toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
  // "dezembro de 2026" -> "Dezembro de 2026"
  const title = label.charAt(0).toUpperCase() + label.slice(1)
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const now = new Date()
  const todayKey = toKey(now.getFullYear(), now.getMonth(), now.getDate())

  // casas vazias antes do dia 1 + os dias do mês
  const cells = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]

  return (
    <div className="month">
      <div className="month__header">
        <h2 className="month__title">{title}</h2>
        <div className="month__arrows">
          <button
            type="button"
            className="month__arrow"
            aria-label="Mês anterior"
            onClick={onPrev}
            disabled={!onPrev}
          >
            ‹
          </button>
          <button
            type="button"
            className="month__arrow"
            aria-label="Próximo mês"
            onClick={onNext}
            disabled={!onNext}
          >
            ›
          </button>
        </div>
      </div>

      <div className="month__grid">
        {weekdays.map((weekday, index) => (
          <span key={index} className="month__weekday" aria-hidden="true">
            {weekday}
          </span>
        ))}

        {cells.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} className="month__day month__day_empty" />
          const key = toKey(year, month, day)
          const dayDates = dates.filter((item) => item.date === key)
          const first = dayDates[0]
          const classes = ['month__day']
          if (first) classes.push(`month__day_${first.kind}`)
          if (key === todayKey) classes.push('month__day_today')

          return (
            <div
              key={key}
              className={classes.join(' ')}
              style={first?.kind === 'holiday' ? { '--day-color': first.color } : undefined}
              title={dayDates.map((item) => item.localName).join(', ') || undefined}
            >
              <span className="month__number">{day}</span>
              {first && (
                <span className="month__name">
                  {first.kind === 'birthday' ? (
                    <>
                      <Icon name="gift" size={12} /> {first.person}
                    </>
                  ) : (
                    first.localName
                  )}
                </span>
              )}
            </div>
          )
        })}
      </div>

      <ul className="month__legend">
        <li className="month__legend-item month__legend-item_holiday">Feriado</li>
        <li className="month__legend-item month__legend-item_commercial">Data comercial</li>
        <li className="month__legend-item month__legend-item_birthday">Aniversário</li>
        <li className="month__legend-item month__legend-item_today">Hoje</li>
      </ul>
    </div>
  )
}

export default CalendarMonth
