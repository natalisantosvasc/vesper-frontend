// "Meu negócio": dados do usuário salvos no navegador (localStorage).
import { BUSINESS_STORAGE_KEY } from './constants.js'
import { allCountries } from './countries.js'
import { readFromStorage, saveToStorage } from './download.js'

// O que o negócio faz: deixa as dicas de clima e de datas certas para cada caso.
export const businessTypes = [
  { value: 'restaurante', label: 'Restaurante, bar ou lanchonete' },
  { value: 'padaria', label: 'Padaria, café ou doceria' },
  { value: 'mercado', label: 'Mercado, açougue ou conveniência' },
  { value: 'loja', label: 'Loja de roupas, calçados ou acessórios' },
  { value: 'beleza', label: 'Salão, barbearia ou estética' },
  { value: 'saude', label: 'Clínica, consultório ou farmácia' },
  { value: 'domicilio', label: 'Serviços na casa do cliente (reformas, limpeza, manutenção)' },
  { value: 'escritorio', label: 'Escritório ou serviço com hora marcada' },
  { value: 'outro', label: 'Outro' },
]

// Como o negócio atende (pode ser mais de um).
export const serviceModes = [
  { value: 'local', label: 'No local' },
  { value: 'delivery', label: 'Delivery' },
  { value: 'visita', label: 'Na casa do cliente' },
  { value: 'externa', label: 'Mesas ao ar livre' },
]

// tipos da primeira versão do Vésper -> tipos novos (para quem já tinha salvo)
const oldTypes = { comercio: 'loja', servicos: 'escritorio', alimentacao: 'restaurante' }

export const defaultBusiness = {
  name: '',
  type: 'outro',
  serviceModes: ['local'],
  countryCode: 'BR',
  city: '',
  opensAt: '08:00',
  closesAt: '18:00',
  // se o negócio costuma abrir em feriados (deixa a mensagem já no caso certo)
  opensOnHolidays: false,
}

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

const isTime = (value) => typeof value === 'string' && /^\d{2}:\d{2}$/.test(value)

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
  return {
    name: text(data.name, 60),
    type: cleanType(data.type),
    serviceModes: cleanModes(data.serviceModes),
    countryCode: allCountries.some((item) => item.code === data.countryCode)
      ? data.countryCode
      : defaultBusiness.countryCode,
    city: text(data.city, 60),
    opensAt: isTime(data.opensAt) ? data.opensAt : defaultBusiness.opensAt,
    closesAt: isTime(data.closesAt) ? data.closesAt : defaultBusiness.closesAt,
    opensOnHolidays: data.opensOnHolidays === true,
  }
}

export function loadBusiness() {
  return cleanBusiness(readFromStorage(BUSINESS_STORAGE_KEY))
}

export function saveBusiness(business) {
  return saveToStorage(BUSINESS_STORAGE_KEY, business)
}
