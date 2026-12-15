// Busca feriados na API pública Nager.Date (gratuita, sem chave).
// Documentação: https://date.nager.at/Api
import { HOLIDAYS_API_URL, REQUEST_TIMEOUT_MS } from './constants.js'
import { toDateKey } from './dates.js'
import { getOptionalDays } from './localHolidays.js'

function checkResponse(res) {
  if (res.ok) {
    return res.json()
  }
  return Promise.reject(new Error(`Erro ${res.status} ao buscar feriados`))
}

// Feriados que já foram buscados nesta visita (país + ano -> resposta).
// Assim, voltar para um país já visto é instantâneo.
const cache = new Map()

// Retorna só os feriados nacionais (global: true) de um país em um ano.
export function getHolidays(year, countryCode) {
  const key = `${countryCode}-${year}`
  if (!cache.has(key)) {
    const request = fetchHolidays(year, countryCode)
    // se der erro, não guarda: a próxima tentativa busca de novo
    request.catch(() => cache.delete(key))
    cache.set(key, request)
  }
  return cache.get(key)
}

// Nome do feriado como aparece na tela: o nome do próprio país quando ele usa
// o nosso alfabeto (ex.: "Natal", "Navidad"); se usar outro (japonês, árabe...),
// mostramos o nome em inglês, que todo mundo consegue ler.
const LATIN_TEXT = /^[\p{Script=Latin}\p{N}\p{P}\p{Zs}'’]+$/u

function readableName(holiday) {
  return LATIN_TEXT.test(holiday.localName) ? holiday.localName : holiday.name
}

// No Brasil, a API mistura feriados nacionais com Carnaval e Corpus Christi, que por
// lei são pontos facultativos, e com a Páscoa, que está nas datas comerciais.
function fixBrazil(holidays, year) {
  const list = holidays
    .filter((holiday) => holiday.name !== 'Easter Sunday')
    .map((holiday) =>
      holiday.types.includes('Optional') || holiday.name === 'Corpus Christi'
        ? { ...holiday, types: ['Optional'], scope: 'optional' }
        : holiday,
    )
  return [...list, ...getOptionalDays(year)].sort((a, b) => a.date.localeCompare(b.date))
}

function fetchHolidays(year, countryCode) {
  return fetch(`${HOLIDAYS_API_URL}/PublicHolidays/${year}/${countryCode}`, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
    .then(checkResponse)
    .then((holidays) =>
      holidays
        .filter((holiday) => holiday.global)
        .map((holiday) => ({
          id: `${holiday.countryCode}-${holiday.date}-${holiday.name}`,
          date: holiday.date,
          localName: readableName(holiday),
          name: holiday.name,
          countryCode: holiday.countryCode,
          types: holiday.types,
          kind: 'holiday',
          scope: 'national',
        })),
    )
    .then((holidays) => (countryCode === 'BR' ? fixBrazil(holidays, year) : holidays))
}

// Próximos feriados a partir de hoje (procura no ano atual e no próximo).
export function getUpcomingHolidays(countryCode, today = new Date()) {
  const year = today.getFullYear()
  return Promise.all([
    getHolidays(year, countryCode),
    getHolidays(year + 1, countryCode),
  ]).then(([thisYear, nextYear]) => {
    const todayKey = toDateKey(today)
    return [...thisYear, ...nextYear].filter((holiday) => holiday.date >= todayKey)
  })
}

