// Fornecedores salvos no navegador (localStorage).
const STORAGE_KEY = 'vesper-suppliers'

export function loadSuppliers() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function saveSuppliers(suppliers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(suppliers))
}
