// Datas comerciais (não vêm da API: são calculadas aqui).
import { ruleToDateKey } from './localHolidays.js'

function toKey(year, month, day) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

// n-ésimo dia da semana do mês (weekday: 0 = domingo). Ex.: 2º domingo de maio.
function nthWeekday(year, month, weekday, n) {
  const first = new Date(year, month - 1, 1).getDay()
  const day = 1 + ((weekday - first + 7) % 7) + (n - 1) * 7
  return toKey(year, month, day)
}

// Quantos dias depois de uma data (pode ser negativo).
function shift(dateKey, days) {
  const [year, month, day] = dateKey.split('-').map(Number)
  const date = new Date(year, month - 1, day + days)
  return toKey(date.getFullYear(), date.getMonth() + 1, date.getDate())
}

// Black Friday: a sexta depois da 4ª quinta-feira de novembro.
const blackFriday = (year) => shift(nthWeekday(year, 11, 4, 4), 1)

// [data, nome no país, nome em inglês]
const datesByCountry = {
  BR: (year) => [
    [toKey(year, 3, 15), 'Dia do Consumidor', 'Consumer Day'],
    [ruleToDateKey('P+0', year), 'Páscoa', 'Easter'],
    [nthWeekday(year, 5, 0, 2), 'Dia das Mães', "Mother's Day"],
    [toKey(year, 6, 12), 'Dia dos Namorados', "Valentine's Day"],
    [nthWeekday(year, 8, 0, 2), 'Dia dos Pais', "Father's Day"],
    [toKey(year, 9, 15), 'Dia do Cliente', 'Customer Day'],
    [toKey(year, 10, 12), 'Dia das Crianças', "Children's Day"],
    [blackFriday(year), 'Black Friday', 'Black Friday'],
    [toKey(year, 12, 24), 'Véspera de Natal', 'Christmas Eve'],
    [toKey(year, 12, 31), 'Véspera de Ano-Novo', "New Year's Eve"],
  ],
  US: (year) => [
    [toKey(year, 2, 14), "Valentine's Day", "Valentine's Day"],
    [nthWeekday(year, 5, 0, 2), "Mother's Day", "Mother's Day"],
    [nthWeekday(year, 6, 0, 3), "Father's Day", "Father's Day"],
    [toKey(year, 10, 31), 'Halloween', 'Halloween'],
    [blackFriday(year), 'Black Friday', 'Black Friday'],
    [shift(blackFriday(year), 3), 'Cyber Monday', 'Cyber Monday'],
    [toKey(year, 12, 24), 'Christmas Eve', 'Christmas Eve'],
  ],
  PT: (year) => [
    [toKey(year, 2, 14), 'Dia dos Namorados', "Valentine's Day"],
    [toKey(year, 3, 19), 'Dia do Pai', "Father's Day"],
    [nthWeekday(year, 5, 0, 1), 'Dia da Mãe', "Mother's Day"],
    [toKey(year, 6, 1), 'Dia da Criança', "Children's Day"],
    [blackFriday(year), 'Black Friday', 'Black Friday'],
    [toKey(year, 12, 24), 'Véspera de Natal', 'Christmas Eve'],
  ],
  AR: (year) => [
    [toKey(year, 2, 14), 'Día de los Enamorados', "Valentine's Day"],
    [nthWeekday(year, 6, 0, 3), 'Día del Padre', "Father's Day"],
    [nthWeekday(year, 8, 0, 3), 'Día de las Infancias', "Children's Day"],
    [nthWeekday(year, 10, 0, 3), 'Día de la Madre', "Mother's Day"],
    [toKey(year, 12, 24), 'Nochebuena', 'Christmas Eve'],
  ],
  MX: (year) => [
    [toKey(year, 1, 6), 'Día de Reyes', "Three Kings' Day"],
    [toKey(year, 2, 14), 'Día del Amor y la Amistad', "Valentine's Day"],
    [toKey(year, 4, 30), 'Día del Niño', "Children's Day"],
    [toKey(year, 5, 10), 'Día de las Madres', "Mother's Day"],
    [nthWeekday(year, 6, 0, 3), 'Día del Padre', "Father's Day"],
    // a sexta antes da 3ª segunda-feira de novembro
    [shift(nthWeekday(year, 11, 1, 3), -3), 'El Buen Fin', 'El Buen Fin'],
    [toKey(year, 12, 24), 'Nochebuena', 'Christmas Eve'],
  ],
}

export function hasCommercialDates(countryCode) {
  return countryCode in datesByCountry
}

export function getCommercialDates(year, countryCode) {
  if (!hasCommercialDates(countryCode)) return []
  return datesByCountry[countryCode](year).map(([date, localName, name]) => ({
    id: `${countryCode}-${date}-${name}`,
    date,
    localName,
    name,
    countryCode,
    types: ['Commercial'],
    kind: 'commercial',
  }))
}

// Junta feriados e datas comerciais em ordem de data.
export function mergeByDate(...lists) {
  return lists.flat().sort((a, b) => a.date.localeCompare(b.date))
}
