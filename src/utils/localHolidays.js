// Feriados estaduais, municipais e pontos facultativos do Brasil.
// Os municipais ficam em public/feriados, um arquivo por estado: o navegador baixa
// só o do estado escolhido.
import { REQUEST_TIMEOUT_MS } from './constants.js'
import { toDateKey } from './dates.js'
import { getState } from './states.js'

// Domingo de Páscoa (cálculo conhecido como "Meeus/Jones/Butcher").
export function getEaster(year) {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1)
}

// '07-09', 'P+60' ou 'D08-11' -> data daquele ano (a explicação está em states.js).
export function ruleToDateKey(rule, year) {
  if (rule.startsWith('P')) {
    const date = getEaster(year)
    date.setDate(date.getDate() + Number(rule.slice(1)))
    return toDateKey(date)
  }
  if (rule.startsWith('D')) {
    const [month, day] = rule.slice(1).split('-').map(Number)
    const date = new Date(year, month - 1, day)
    date.setDate(date.getDate() + ((7 - date.getDay()) % 7))
    return toDateKey(date)
  }
  return `${year}-${rule}`
}

function toHoliday([rule, name], year, scope) {
  const date = ruleToDateKey(rule, year)
  return {
    id: `BR-${scope}-${date}-${name}`,
    date,
    localName: name,
    name,
    countryCode: 'BR',
    types: [scope === 'optional' ? 'Optional' : 'Public'],
    kind: 'holiday',
    scope,
  }
}

// Pontos facultativos que a Nager.Date não traz. Como a maioria dos negócios abre
// nesses dias, eles não entram nos avisos de emenda.
export function getOptionalDays(year) {
  return [
    ['P-46', 'Quarta-feira de Cinzas'],
    ['10-28', 'Dia do Servidor Público'],
  ].map((item) => ({ ...toHoliday(item, year, 'optional'), isWorkday: true }))
}

const stateFiles = new Map()

// UF -> { 'Nome da cidade': { holidays: [[data, nome]], official: true } }
export function loadCities(uf) {
  if (!stateFiles.has(uf)) {
    const request = fetch(`/feriados/${uf}.json`, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    }).then((res) =>
      res.ok ? res.json() : Promise.reject(new Error(`Erro ${res.status} ao buscar as cidades`)),
    )
    // se der erro, não guarda: a próxima tentativa busca de novo
    request.catch(() => stateFiles.delete(uf))
    stateFiles.set(uf, request)
  }
  return stateFiles.get(uf)
}

// Feriados do estado e da cidade do negócio + os que a pessoa adicionou.
export function getLocalHolidays(year, business, city, ownHolidays) {
  const state = getState(business.state)
  if (!state) return []
  const own = ownHolidays
    .filter((item) => item.state === business.state && item.city === business.city)
    .map((item) => [item.date, item.name])
  return [
    ...state.holidays.map((item) => toHoliday(item, year, 'state')),
    ...[...(city?.holidays ?? []), ...own].map((item) => toHoliday(item, year, 'city')),
  ]
}

// Junta os do país com os locais, um por dia. No mesmo dia vale esta ordem:
// nacional, estadual, municipal e, por último, ponto facultativo (ex.: Corpus Christi
// é facultativo no país, mas é feriado em muitas cidades).
const scopeOrder = ['national', 'state', 'city', 'optional']

export function joinHolidays(national, local) {
  const days = new Set()
  return [...national, ...local]
    .sort((a, b) => scopeOrder.indexOf(a.scope) - scopeOrder.indexOf(b.scope))
    .filter((item) => !days.has(item.date) && days.add(item.date))
}
