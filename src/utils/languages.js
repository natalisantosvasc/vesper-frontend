// Idioma de cada país, para os nomes das datas e as mensagens prontas.
// Vale a primeira ou a segunda língua do país: português, espanhol ou inglês
// (se tiver duas delas, vale a mais falada). Nos outros países, usamos o inglês.
const portugueseCountries = ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST']
const spanishCountries = [
  'AD', 'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ', 'GT', 'HN', 'MX', 'NI', 'PA',
  'PE', 'PR', 'PY', 'SV', 'UY', 'VE',
]

export function languageForCountry(countryCode) {
  if (portugueseCountries.includes(countryCode)) return 'pt'
  if (spanishCountries.includes(countryCode)) return 'es'
  return 'en'
}
