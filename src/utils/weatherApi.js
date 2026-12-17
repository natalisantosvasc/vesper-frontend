// Previsão do tempo pela Open-Meteo (gratuita, sem chave).
// Documentação: https://open-meteo.com/en/docs
import { CITY_SUGGESTIONS, FORECAST_API_URL, GEO_API_URL, REQUEST_TIMEOUT_MS } from './constants.js'

// Se a internet travar, desiste depois de 10 segundos (em vez de carregar para sempre).
function request(url) {
  return fetch(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
}

// A API usa o nome de Portugal para esta cidade e não acha o que se usa no Brasil.
const cityAliases = { 'nova york': 'Nova Iorque' }

function cleanCityName(text) {
  const name = text.split(',')[0].trim() // "Pedro Leopoldo, MG" -> "Pedro Leopoldo"
  return cityAliases[name.toLowerCase()] ?? name
}

function checkResponse(res) {
  if (res.ok) return res.json()
  return Promise.reject(new Error(`Erro ${res.status} ao buscar o clima`))
}

function toPlace(result) {
  return {
    id: result.id,
    name: result.name,
    stateName: result.admin1,
    region: [result.admin1, result.country].filter(Boolean).join(', '),
    countryCode: result.country_code,
    latitude: result.latitude,
    longitude: result.longitude,
  }
}

// Texto digitado -> lista de cidades parecidas (para a pessoa escolher a certa).
// As cidades do país do negócio aparecem primeiro.
export function searchCities(text, countryCode) {
  const params = new URLSearchParams({
    name: cleanCityName(text),
    count: String(CITY_SUGGESTIONS),
    language: 'pt',
    format: 'json',
  })
  return request(`${GEO_API_URL}?${params}`)
    .then(checkResponse)
    .then((data) => {
      const places = (data.results ?? []).map(toPlace)
      return [
        ...places.filter((place) => place.countryCode === countryCode),
        ...places.filter((place) => place.countryCode !== countryCode),
      ]
    })
}

// Nome da cidade -> a cidade encontrada (usado só na abertura da página). Com o estado,
// escolhe a certa entre as cidades de mesmo nome (ex.: Bom Jesus existe em vários).
function findCity(city, countryCode, stateName) {
  const count = stateName ? '50' : '1'
  const params = new URLSearchParams({ name: cleanCityName(city), count, language: 'pt', format: 'json' })
  if (countryCode) params.set('countryCode', countryCode)
  return request(`${GEO_API_URL}?${params}`)
    .then(checkResponse)
    .then((data) => {
      const places = (data.results ?? []).map(toPlace)
      const place = places.find((item) => item.stateName === stateName) ?? places[0]
      return place ?? Promise.reject(new Error('not-found'))
    })
}

// Previsão de agora + 7 dias para uma cidade já escolhida.
export function getForecast(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: 'temperature_2m,relative_humidity_2m,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
    timezone: 'auto',
  })
  return request(`${FORECAST_API_URL}?${params}`)
    .then(checkResponse)
    .then((data) => ({
      place,
      current: {
        temperature: Math.round(data.current.temperature_2m),
        humidity: data.current.relative_humidity_2m,
        code: data.current.weather_code,
      },
      days: data.daily.time.map((date, index) => ({
        date,
        code: data.daily.weather_code[index],
        max: Math.round(data.daily.temperature_2m_max[index]),
        min: Math.round(data.daily.temperature_2m_min[index]),
        rain: data.daily.precipitation_probability_max[index] ?? 0,
      })),
    }))
}

// Previsão a partir do nome (abertura da página, com a cidade do "Meu negócio").
export function getWeather(city, countryCode, stateName) {
  return findCity(city, countryCode, stateName).then(getForecast)
}

// Código do tempo (padrão WMO) -> texto e ícone.
export function describeWeather(code) {
  if (code === 0) return { text: 'Céu limpo', icon: 'sun' }
  if (code <= 2) return { text: 'Poucas nuvens', icon: 'cloud-sun' }
  if (code === 3) return { text: 'Nublado', icon: 'cloud' }
  if (code <= 48) return { text: 'Neblina', icon: 'fog' }
  if (code <= 57) return { text: 'Garoa', icon: 'drizzle' }
  if (code <= 67) return { text: 'Chuva', icon: 'rain' }
  if (code <= 77) return { text: 'Neve', icon: 'snow' }
  if (code <= 82) return { text: 'Pancadas de chuva', icon: 'rain' }
  return { text: 'Tempestade', icon: 'storm' }
}
