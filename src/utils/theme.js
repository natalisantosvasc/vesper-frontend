import { saveToStorage } from './download.js'
import { THEME_STORAGE_KEY } from './constants.js'

// A escolha salva é aplicada por public/theme.js, antes da página aparecer.
export function isDarkTheme() {
  return document.documentElement.dataset.theme === 'dark'
}

export function saveTheme(isDark) {
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  saveToStorage(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
}
