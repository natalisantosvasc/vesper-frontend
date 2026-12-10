// "Meu negócio": dados do usuário salvos no navegador (localStorage).
import { BUSINESS_STORAGE_KEY } from './constants.js'
import { allCountries } from './countries.js'
import { readFromStorage, saveToStorage } from './download.js'

export const businessTypes = [
  { value: 'comercio', label: 'Comércio' },
  { value: 'servicos', label: 'Serviços' },
  { value: 'alimentacao', label: 'Alimentação' },
  { value: 'outro', label: 'Outro' },
]

export const defaultBusiness = {
  name: '',
  type: 'comercio',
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

// Confere campo por campo. Se algo vier estranho (arquivo editado, dado antigo),
// usa o valor padrão em vez de quebrar o site.
export function cleanBusiness(saved) {
  const data = saved && typeof saved === 'object' ? saved : {}
  return {
    name: text(data.name, 60),
    type: businessTypes.some((item) => item.value === data.type) ? data.type : defaultBusiness.type,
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
