// Fornecedores salvos no navegador (localStorage).
import { SUPPLIERS_STORAGE_KEY } from './constants.js'
import { readFromStorage, saveToStorage } from './download.js'

const cnpjPattern = /^[0-9A-Z]{2}\.[0-9A-Z]{3}\.[0-9A-Z]{3}\/[0-9A-Z]{4}-\d{2}$/

function text(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

// Só deixa passar fornecedores com CNPJ e nome (sem repetir).
export function cleanSuppliers(list) {
  const seen = new Set()
  return (Array.isArray(list) ? list : [])
    .map((item) => ({
      cnpj: text(item?.cnpj, 18),
      name: text(item?.name, 120),
      isActive: item?.isActive === true,
      status: text(item?.status, 40),
    }))
    .filter((item) => cnpjPattern.test(item.cnpj) && item.name)
    .filter((item) => !seen.has(item.cnpj) && seen.add(item.cnpj))
}

export function loadSuppliers() {
  return cleanSuppliers(readFromStorage(SUPPLIERS_STORAGE_KEY))
}

export function saveSuppliers(suppliers) {
  return saveToStorage(SUPPLIERS_STORAGE_KEY, suppliers)
}
