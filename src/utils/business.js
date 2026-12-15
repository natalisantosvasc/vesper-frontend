// "Meu negócio": dados do usuário salvos no navegador (localStorage).
import { BUSINESS_STORAGE_KEY } from './constants.js'
import { allCountries } from './countries.js'
import { readFromStorage, saveToStorage } from './download.js'
import { weekendOptions } from './hours.js'
import { getState } from './states.js'

// O que o negócio faz: deixa as dicas de clima e de datas certas para cada caso.
export const businessTypes = [
  { value: 'restaurante', label: 'Restaurante, bar ou lanchonete' },
  { value: 'padaria', label: 'Padaria, café ou doceria' },
  { value: 'mercado', label: 'Mercado, açougue ou conveniência' },
  { value: 'loja', label: 'Loja de roupas, calçados ou acessórios' },
  { value: 'beleza', label: 'Salão, barbearia ou estética' },
  { value: 'saude', label: 'Clínica ou consultório' },
  { value: 'farmacia', label: 'Farmácia ou drogaria' },
  { value: 'domicilio', label: 'Serviços na casa do cliente (reformas, limpeza, manutenção)' },
  { value: 'eventos', label: 'Festas, eventos e recreação (pintura facial, decoração, buffet)' },
  { value: 'tecnologia', label: 'Startup, tecnologia ou agência' },
  { value: 'escritorio', label: 'Escritório ou serviço com hora marcada' },
  { value: 'outro', label: 'Outro' },
]

// Como o negócio atende (pode ser mais de um).
export const serviceModes = [
  { value: 'local', label: 'No local' },
  { value: 'delivery', label: 'Delivery' },
  { value: 'visita', label: 'Na casa do cliente' },
  { value: 'externa', label: 'Mesas ao ar livre' },
  { value: 'online', label: 'On-line' },
]

// Escolhe a dica do tipo de negócio. Se ela tiver duas versões, usa "local" para quem
// recebe clientes e "away" para quem não recebe (só delivery, visitas ou on-line).
export function pickTip(tips, business) {
  const tip = tips[business.type] ?? tips.outro
  if (typeof tip === 'string') return tip
  const receivesClients = ['local', 'externa'].some((mode) => business.serviceModes.includes(mode))
  return receivesClients ? tip.local : tip.away
}

// tipos da primeira versão do Vésper -> tipos novos (para quem já tinha salvo)
const oldTypes = { comercio: 'loja', servicos: 'escritorio', alimentacao: 'restaurante' }

export const defaultBusiness = {
  name: '',
  type: 'outro',
  serviceModes: ['local'],
  countryCode: 'BR',
  // estado (sigla), só para o Brasil
  state: '',
  city: '',
  // horário de segunda a sexta
  opensAt: '08:00',
  closesAt: '18:00',
  // fim de semana: none | saturday | both
  weekendDays: 'both',
  weekendOpensAt: '08:00',
  weekendClosesAt: '18:00',
  // se o negócio costuma abrir em feriados (deixa a mensagem já no caso certo)
  opensOnHolidays: false,
  holidayOpensAt: '08:00',
  holidayClosesAt: '18:00',
}

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

const isTime = (value) => typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)

function cleanType(value) {
  const type = oldTypes[value] ?? value
  return businessTypes.some((item) => item.value === type) ? type : defaultBusiness.type
}

function cleanModes(list) {
  if (!Array.isArray(list)) return defaultBusiness.serviceModes
  return serviceModes.map((item) => item.value).filter((value) => list.includes(value))
}

// Confere campo por campo. Se algo vier estranho (arquivo editado, dado antigo),
// usa o valor padrão em vez de quebrar o site.
export function cleanBusiness(saved) {
  const data = saved && typeof saved === 'object' ? saved : {}
  const opensAt = isTime(data.opensAt) ? data.opensAt : defaultBusiness.opensAt
  const closesAt = isTime(data.closesAt) ? data.closesAt : defaultBusiness.closesAt
  const countryCode = allCountries.some((item) => item.code === data.countryCode)
    ? data.countryCode
    : defaultBusiness.countryCode
  return {
    name: text(data.name, 60),
    type: cleanType(data.type),
    serviceModes: cleanModes(data.serviceModes),
    countryCode,
    state: countryCode === 'BR' && getState(data.state) ? data.state : '',
    city: text(data.city, 60),
    opensAt,
    closesAt,
    // quem salvou antes de existir horário de fim de semana e de feriado
    // continua com o mesmo horário em todos os dias
    weekendDays: weekendOptions.some((item) => item.value === data.weekendDays)
      ? data.weekendDays
      : defaultBusiness.weekendDays,
    weekendOpensAt: isTime(data.weekendOpensAt) ? data.weekendOpensAt : opensAt,
    weekendClosesAt: isTime(data.weekendClosesAt) ? data.weekendClosesAt : closesAt,
    opensOnHolidays: data.opensOnHolidays === true,
    holidayOpensAt: isTime(data.holidayOpensAt) ? data.holidayOpensAt : opensAt,
    holidayClosesAt: isTime(data.holidayClosesAt) ? data.holidayClosesAt : closesAt,
  }
}

export function loadBusiness() {
  return cleanBusiness(readFromStorage(BUSINESS_STORAGE_KEY))
}

export function saveBusiness(business) {
  return saveToStorage(BUSINESS_STORAGE_KEY, business)
}
