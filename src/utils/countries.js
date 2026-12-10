// Países com cor própria no Vésper (as cores foram escolhidas pela Nátali).
// Para mudar a cor de um país, basta mudar aqui: chips e cartões leem deste arquivo.
export { DEFAULT_COUNTRY } from './constants.js'

export const countries = [
  { code: 'BR', name: 'Brasil', flag: '🇧🇷', color: '#009C3B' },
  { code: 'US', name: 'Estados Unidos', flag: '🇺🇸', color: '#0A3161' },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹', color: '#F28C28' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷', color: '#74ACDF' },
  { code: 'MX', name: 'México', flag: '🇲🇽', color: '#CE1126' },
]


export function getCountry(code) {
  return countries.find((country) => country.code === code)
}
