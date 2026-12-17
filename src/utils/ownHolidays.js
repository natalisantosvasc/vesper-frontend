// Feriados da cidade que a própria pessoa adicionou (salvos no navegador).
import { OWN_HOLIDAYS_STORAGE_KEY } from './constants.js'
import { readFromStorage, saveToStorage } from './download.js'
import { getState } from './states.js'

const datePattern = /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

// Só deixa passar feriados com nome, data e cidade de verdade (um por dia em cada cidade).
export function cleanOwnHolidays(list) {
  const ids = new Set()
  return (Array.isArray(list) ? list : [])
    .map((item) => ({
      state: getState(item?.state) ? item.state : '',
      city: text(item?.city, 60),
      date: text(item?.date, 5),
      name: text(item?.name, 60),
    }))
    .filter((item) => item.state && item.city && item.name && datePattern.test(item.date))
    .map((item) => ({ id: `${item.state}-${item.city}-${item.date}`, ...item }))
    .filter((item) => !ids.has(item.id) && ids.add(item.id))
}

export function loadOwnHolidays() {
  return cleanOwnHolidays(readFromStorage(OWN_HOLIDAYS_STORAGE_KEY))
}

export function saveOwnHolidays(holidays) {
  return saveToStorage(OWN_HOLIDAYS_STORAGE_KEY, holidays)
}
