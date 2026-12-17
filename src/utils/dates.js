import { MS_PER_DAY } from './constants.js'

// Nome de cada tipo de data, para as etiquetas dos cartões.
export const typeLabels = {
  national: 'Feriado nacional',
  state: 'Feriado estadual',
  city: 'Feriado municipal',
  optional: 'Ponto facultativo',
  commercial: 'Data comercial',
  birthday: 'Aniversário da equipe',
}

// Tipo da data, que define a etiqueta e a cor: nos feriados é a abrangência
// (national, state, city, optional); nas outras, commercial ou birthday.
export function getDateType(item) {
  return item.scope ?? item.kind
}

// "2027-04-21" -> Date no fuso local (new Date("2027-04-21") usaria UTC e
// no Brasil viraria o dia 20 às 21h).
export function parseDate(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function toDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// Quantos dias faltam (negativo = já passou).
export function daysUntil(dateKey, today = new Date()) {
  const diff = parseDate(dateKey) - startOfDay(today)
  return Math.round(diff / MS_PER_DAY)
}

export function countdownText(days) {
  if (days < 0) return 'Já passou'
  if (days === 0) return 'É hoje!'
  if (days === 1) return 'É amanhã!'
  return `Faltam ${days} dias`
}

// "21 de abril de 2027"
export function formatDate(dateKey) {
  return parseDate(dateKey).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// "quarta-feira"
export function weekdayName(dateKey) {
  return parseDate(dateKey).toLocaleDateString('pt-BR', { weekday: 'long' })
}

// Feriado na terça ou na quinta costuma virar "emenda" (ponte).
// Só vale para feriados (e não para os dias em que quase todo mundo trabalha).
export function getBridge(item) {
  if (item.kind !== 'holiday' || item.isWorkday) return null
  const weekday = parseDate(item.date).getDay()
  if (weekday === 2) return 'Possível emenda com a segunda-feira'
  if (weekday === 4) return 'Possível emenda com a sexta-feira'
  return null
}

// Dia que vira a emenda: segunda (feriado na terça) ou sexta (feriado na quinta).
export function getBridgeDate(item) {
  if (!getBridge(item)) return null
  const date = parseDate(item.date)
  date.setDate(date.getDate() + (date.getDay() === 2 ? -1 : 1))
  return toDateKey(date)
}
