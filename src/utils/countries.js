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

// Todos os países que a API de feriados (Nager.Date) atende.
// Os 5 de cima aparecem como botões; os outros ficam no seletor "Outro país".
const HOLIDAY_API_CODES = [
  'AD', 'AG', 'AI', 'AL', 'AM', 'AO', 'AR', 'AT', 'AU', 'AW', 'AX', 'BA', 'BB', 'BD', 'BE', 'BF',
  'BG', 'BH', 'BI', 'BJ', 'BL', 'BM', 'BO', 'BQ', 'BR', 'BS', 'BW', 'BY', 'BZ', 'CA', 'CC', 'CD',
  'CF', 'CG', 'CH', 'CI', 'CK', 'CL', 'CM', 'CN', 'CO', 'CR', 'CU', 'CV', 'CW', 'CX', 'CY', 'CZ',
  'DE', 'DJ', 'DK', 'DM', 'DO', 'DZ', 'EC', 'EE', 'EG', 'ER', 'ES', 'ET', 'FI', 'FK', 'FM', 'FO',
  'FR', 'GA', 'GB', 'GD', 'GE', 'GF', 'GG', 'GH', 'GI', 'GL', 'GM', 'GN', 'GP', 'GQ', 'GR', 'GT',
  'GW', 'GY', 'HK', 'HN', 'HR', 'HT', 'HU', 'ID', 'IE', 'IM', 'IQ', 'IS', 'IT', 'JE', 'JM', 'JP',
  'KE', 'KH', 'KI', 'KM', 'KN', 'KR', 'KY', 'KZ', 'LC', 'LI', 'LR', 'LS', 'LT', 'LU', 'LV', 'LY',
  'MA', 'MC', 'MD', 'ME', 'MF', 'MG', 'MH', 'MK', 'ML', 'MN', 'MP', 'MQ', 'MR', 'MS', 'MT', 'MW',
  'MX', 'MZ', 'NA', 'NC', 'NE', 'NF', 'NG', 'NI', 'NL', 'NO', 'NR', 'NU', 'NZ', 'PA', 'PE', 'PF',
  'PG', 'PH', 'PL', 'PM', 'PN', 'PR', 'PT', 'PW', 'PY', 'RO', 'RS', 'RU', 'RW', 'SB', 'SC', 'SD',
  'SE', 'SG', 'SH', 'SI', 'SJ', 'SK', 'SL', 'SM', 'SN', 'SO', 'SR', 'SS', 'ST', 'SV', 'SX', 'SY',
  'SZ', 'TC', 'TD', 'TG', 'TK', 'TN', 'TO', 'TR', 'TT', 'TV', 'TZ', 'UA', 'UG', 'US', 'UY', 'VA',
  'VC', 'VE', 'VG', 'VI', 'VN', 'VU', 'WF', 'WS', 'YE', 'ZA', 'ZM', 'ZW',
]

// cor dos países do seletor: a cor principal do Vésper
const OTHER_COUNTRY_COLOR = '#3D59FA'

const regionNames = new Intl.DisplayNames(['pt-BR'], { type: 'region' })

export const moreCountries = HOLIDAY_API_CODES.filter(
  (code) => !countries.some((country) => country.code === code),
)
  .map((code) => ({ code, name: regionNames.of(code) ?? code, color: OTHER_COUNTRY_COLOR }))
  .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))

export const allCountries = [...countries, ...moreCountries]

export function getCountry(code) {
  return allCountries.find((country) => country.code === code)
}
