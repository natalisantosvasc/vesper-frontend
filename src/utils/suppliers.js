// Fornecedores salvos no navegador (localStorage).
import { SUPPLIERS_STORAGE_KEY } from './constants.js'

export function loadSuppliers() {
  try {
    const saved = JSON.parse(localStorage.getItem(SUPPLIERS_STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function saveSuppliers(suppliers) {
  localStorage.setItem(SUPPLIERS_STORAGE_KEY, JSON.stringify(suppliers))
}
