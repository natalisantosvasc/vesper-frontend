import { daysUntil, weekdayName } from './dates.js'

// Limites das regras (aparecem também na fileira de etiquetas da página Clima).
export const RAIN_LIMIT = 60
export const HOT_LIMIT = 30
export const COLD_LIMIT = 15

// "hoje", "amanhã" ou o dia da semana ("sábado")
function dayName(dateKey) {
  const days = daysUntil(dateKey)
  if (days === 0) return 'hoje'
  if (days === 1) return 'amanhã'
  return weekdayName(dateKey)
}

// ["hoje", "sexta-feira", "sábado"] -> "hoje, sexta-feira e sábado"
function joinDays(list, total) {
  if (list.length === total) return 'a semana toda'
  const names = list.map((day) => dayName(day.date))
  if (names.length === 1) return names[0]
  return `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Dicas para o negócio conforme a previsão (regras simples, sem IA).
// Cada regra junta TODOS os dias que passam do limite.
export function getWeatherTips(days) {
  const tips = []
  const rainyDays = days.filter((day) => day.rain >= RAIN_LIMIT)
  const hotDays = days.filter((day) => day.max >= HOT_LIMIT)
  const coldDays = days.filter((day) => day.min <= COLD_LIMIT)

  if (rainyDays.length > 0) {
    const most = Math.max(...rainyDays.map((day) => day.rain))
    tips.push(
      `Chuva ${joinDays(rainyDays, days.length)} (até ${most}% de chance): avise as entregas e deixe guarda-chuvas na entrada.`,
    )
  }
  if (hotDays.length > 0) {
    const most = Math.max(...hotDays.map((day) => day.max))
    tips.push(
      `Calor ${joinDays(hotDays, days.length)} (até ${most}°): reforce bebidas geladas e a ventilação do espaço.`,
    )
  }
  if (coldDays.length > 0) {
    const least = Math.min(...coldDays.map((day) => day.min))
    tips.push(
      `Frio ${joinDays(coldDays, days.length)} (até ${least}°): bebidas quentes e agasalhos costumam vender mais.`,
    )
  }
  if (tips.length === 0) {
    tips.push('Semana tranquila: bom momento para ações na calçada e entregas sem atraso.')
  }
  return tips.map(capitalize)
}
