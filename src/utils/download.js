// Faz o navegador baixar um arquivo criado aqui mesmo (cópia dos dados, modelo da planilha).
export function downloadFile(fileName, content, type) {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.append(link)
  link.click()
  link.remove()
  // espera o download começar antes de liberar o arquivo da memória
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// Grava no localStorage sem quebrar o site se o navegador recusar
// (modo anônimo antigo, armazenamento cheio). Devolve true se deu certo.
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function readFromStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}
