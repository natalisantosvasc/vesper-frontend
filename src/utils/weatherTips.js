import { daysUntil, parseDate, weekdayName } from './dates.js'

// "hoje", "amanhã", "na sexta-feira" ou "no sábado"
function when(dateKey) {
  const days = daysUntil(dateKey)
  if (days === 0) return 'hoje'
  if (days === 1) return 'amanhã'
  const weekday = parseDate(dateKey).getDay()
  return `${weekday === 0 || weekday === 6 ? 'no' : 'na'} ${weekdayName(dateKey)}`
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Limites das regras (aparecem também na fileira de etiquetas da página Clima).
export const RAIN_LIMIT = 60
export const HOT_LIMIT = 30
export const COLD_LIMIT = 12

// Dicas para o negócio conforme a previsão (regras simples, sem IA).
export function getWeatherTips(days) {
  const tips = []
  const rainyDay = days.find((day) => day.rain >= RAIN_LIMIT)
  const hotDay = days.find((day) => day.max >= HOT_LIMIT)
  const coldDay = days.find((day) => day.min <= COLD_LIMIT)

  if (rainyDay) {
    tips.push(
      `${capitalize(when(rainyDay.date))}, ${rainyDay.rain}% de chance de chuva: avise as entregas e deixe guarda-chuvas na entrada.`,
    )
  }
  if (hotDay) {
    tips.push(
      `Calor de ${hotDay.max}° ${when(hotDay.date)}: reforce bebidas geladas e a ventilação do espaço.`,
    )
  }
  if (coldDay) {
    tips.push(
      `Frio de ${coldDay.min}° ${when(coldDay.date)}: bebidas quentes e agasalhos costumam vender mais.`,
    )
  }
  if (tips.length === 0) {
    tips.push('Semana tranquila: bom momento para ações na calçada e entregas sem atraso.')
  }
  return tips
}
