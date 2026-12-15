import { useState } from 'react'
import Icon from '../Icon/Icon.jsx'
import { isDarkTheme, saveTheme } from '../../utils/theme.js'
import './ThemeToggle.css'

// Botão com sol e lua: troca entre a tela clara e a escura.
function ThemeToggle() {
  const [isDark, setIsDark] = useState(isDarkTheme)

  function handleClick() {
    saveTheme(!isDark)
    setIsDark(!isDark)
  }

  return (
    <button
      type="button"
      className={isDark ? 'theme-toggle theme-toggle_dark' : 'theme-toggle'}
      role="switch"
      aria-checked={isDark}
      aria-label="Tela escura"
      title={isDark ? 'Mudar para a tela clara' : 'Mudar para a tela escura'}
      onClick={handleClick}
    >
      <Icon name="sun" size={16} />
      <Icon name="moon" size={16} />
    </button>
  )
}

export default ThemeToggle
