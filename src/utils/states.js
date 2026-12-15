// Estados do Brasil e a lista de cidades de cada um (public/cidades.json).
import { REQUEST_TIMEOUT_MS } from './constants.js'

export const states = [
  { uf: 'AC', name: 'Acre' },
  { uf: 'AL', name: 'Alagoas' },
  { uf: 'AP', name: 'Amapá' },
  { uf: 'AM', name: 'Amazonas' },
  { uf: 'BA', name: 'Bahia' },
  { uf: 'CE', name: 'Ceará' },
  { uf: 'DF', name: 'Distrito Federal' },
  { uf: 'ES', name: 'Espírito Santo' },
  { uf: 'GO', name: 'Goiás' },
  { uf: 'MA', name: 'Maranhão' },
  { uf: 'MT', name: 'Mato Grosso' },
  { uf: 'MS', name: 'Mato Grosso do Sul' },
  { uf: 'MG', name: 'Minas Gerais' },
  { uf: 'PA', name: 'Pará' },
  { uf: 'PB', name: 'Paraíba' },
  { uf: 'PR', name: 'Paraná' },
  { uf: 'PE', name: 'Pernambuco' },
  { uf: 'PI', name: 'Piauí' },
  { uf: 'RJ', name: 'Rio de Janeiro' },
  { uf: 'RN', name: 'Rio Grande do Norte' },
  { uf: 'RS', name: 'Rio Grande do Sul' },
  { uf: 'RO', name: 'Rondônia' },
  { uf: 'RR', name: 'Roraima' },
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'SP', name: 'São Paulo' },
  { uf: 'SE', name: 'Sergipe' },
  { uf: 'TO', name: 'Tocantins' },
]

export function getState(uf) {
  return states.find((state) => state.uf === uf)
}

// "Pedro Leopoldo, MG" (sem estado, fica só a cidade)
export function formatCity(city, uf) {
  return uf ? `${city}, ${uf}` : city
}

// O arquivo só é baixado quando a pessoa escolhe um estado, e uma vez só.
let cities = null

export function loadCities(uf) {
  cities ??= fetch('/cidades.json', { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`Erro ${res.status}`))))
    .catch((err) => {
      cities = null // deu erro: tenta de novo na próxima vez
      throw err
    })
  return cities.then((data) => data[uf] ?? [])
}
