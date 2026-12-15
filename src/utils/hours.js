// Horários do "Meu negócio": segunda a sexta, fim de semana e feriados.
import { parseDate } from './dates.js'

// Em quais dias do fim de semana o negócio abre.
export const weekendOptions = [
  { value: 'none', label: 'Fechado' },
  { value: 'saturday', label: 'Só sábado' },
  { value: 'both', label: 'Sábado e domingo' },
]

// Horário normal daquele dia da semana (null = o negócio não abre nesse dia).
export function getUsualHours(dateKey, business) {
  const weekday = parseDate(dateKey).getDay()
  const isSunday = weekday === 0
  const isSaturday = weekday === 6
  if (!isSunday && !isSaturday) {
    return { opensAt: business.opensAt, closesAt: business.closesAt }
  }
  const isOpen =
    business.weekendDays === 'both' || (isSaturday && business.weekendDays === 'saturday')
  return isOpen
    ? { opensAt: business.weekendOpensAt, closesAt: business.weekendClosesAt }
    : null
}

// Horário que já vem preenchido na mensagem de uma data.
export function getHoursForDate(holiday, business) {
  if (holiday.kind === 'holiday' && business.opensOnHolidays) {
    return { opensAt: business.holidayOpensAt, closesAt: business.holidayClosesAt }
  }
  return (
    getUsualHours(holiday.date, business) ?? {
      opensAt: business.opensAt,
      closesAt: business.closesAt,
    }
  )
}

const hoursText = {
  pt: (opens, closes) => `das ${opens} às ${closes}`,
  en: (opens, closes) => `${opens} to ${closes}`,
  es: (opens, closes) => `de ${opens} a ${closes}`,
}

const daysText = {
  pt: {
    weekdays: 'de segunda a sexta',
    untilSaturday: 'de segunda a sábado',
    saturday: 'e aos sábados',
    both: 'e aos sábados e domingos',
  },
  en: {
    weekdays: 'Monday to Friday',
    untilSaturday: 'Monday to Saturday',
    saturday: 'and Saturdays',
    both: 'and Saturdays and Sundays',
  },
  es: {
    weekdays: 'de lunes a viernes',
    untilSaturday: 'de lunes a sábado',
    saturday: 'y los sábados',
    both: 'y los sábados y domingos',
  },
}

// Horário da semana toda por extenso, para as mensagens:
// "das 08:00 às 18:00" (todo dia igual) ou
// "de segunda a sexta, das 08:00 às 18:00, e aos sábados, das 09:00 às 13:00".
export function describeWeek(business, lang) {
  const { opensAt, closesAt, weekendDays, weekendOpensAt, weekendClosesAt } = business
  const days = daysText[lang]
  const week = hoursText[lang](opensAt, closesAt)
  if (weekendDays === 'none') return `${days.weekdays}, ${week}`

  const isSameHours = weekendOpensAt === opensAt && weekendClosesAt === closesAt
  if (isSameHours) return weekendDays === 'both' ? week : `${days.untilSaturday}, ${week}`

  const weekend = hoursText[lang](weekendOpensAt, weekendClosesAt)
  return `${days.weekdays}, ${week}, ${days[weekendDays]}, ${weekend}`
}
