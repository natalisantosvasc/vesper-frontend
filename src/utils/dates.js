import { MS_PER_DAY } from './constants.js'

// Nome de cada tipo de data, para as etiquetas dos cartões.
export const kindLabels = {
  holiday: 'Feriado nacional',
  commercial: 'Data comercial',
  birthday: 'Aniversário da equipe',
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
export function getBridge(dateKey) {
  const weekday = parseDate(dateKey).getDay()
  if (weekday === 2) return 'Possível emenda com a segunda-feira'
  if (weekday === 4) return 'Possível emenda com a sexta-feira'
  return null
}

// Dia que vira a emenda: segunda (feriado na terça) ou sexta (feriado na quinta).
export function getBridgeDate(dateKey) {
  const date = parseDate(dateKey)
  const weekday = date.getDay()
  if (weekday !== 2 && weekday !== 4) return null
  date.setDate(date.getDate() + (weekday === 2 ? -1 : 1))
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}
