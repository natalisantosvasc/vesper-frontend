// "Meu negócio": dados do usuário salvos no navegador (localStorage).
import { BUSINESS_STORAGE_KEY } from './constants.js'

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
}

export function loadBusiness() {
  try {
    const saved = JSON.parse(localStorage.getItem(BUSINESS_STORAGE_KEY))
    return { ...defaultBusiness, ...saved }
  } catch {
    return defaultBusiness
  }
}

export function saveBusiness(business) {
  localStorage.setItem(BUSINESS_STORAGE_KEY, JSON.stringify(business))
}
