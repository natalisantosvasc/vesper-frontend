// Previsão do tempo pela Open-Meteo (gratuita, sem chave).
// Documentação: https://open-meteo.com/en/docs
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

// Se a internet travar, desiste depois de 10 segundos (em vez de carregar para sempre).
const TIMEOUT_MS = 10000

function request(url) {
  return fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })
}

function checkResponse(res) {
  if (res.ok) return res.json()
  return Promise.reject(new Error(`Erro ${res.status} ao buscar o clima`))
}

// Nome da cidade -> { name, region, latitude, longitude }
function findCity(city, countryCode) {
  const params = new URLSearchParams({ name: city, count: '1', language: 'pt', format: 'json' })
  if (countryCode) params.set('countryCode', countryCode)
  return request(`${GEO_URL}?${params}`)
    .then(checkResponse)
    .then((data) => {
      const place = data.results?.[0]
      if (!place) return Promise.reject(new Error('not-found'))
      return {
        name: place.name,
        region: [place.admin1, place.country].filter(Boolean).join(', '),
        latitude: place.latitude,
        longitude: place.longitude,
      }
    })
}

// Previsão de agora + 7 dias para uma cidade.
export function getWeather(city, countryCode) {
  return findCity(city, countryCode).then((place) => {
    const params = new URLSearchParams({
      latitude: place.latitude,
      longitude: place.longitude,
      current: 'temperature_2m,relative_humidity_2m,weather_code',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
      timezone: 'auto',
    })
    return request(`${FORECAST_URL}?${params}`)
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
  })
}

// Código do tempo (padrão WMO) -> texto e ícone.
export function describeWeather(code) {
  if (code === 0) return { text: 'Céu limpo', icon: '☀️' }
  if (code <= 2) return { text: 'Poucas nuvens', icon: '🌤️' }
  if (code === 3) return { text: 'Nublado', icon: '☁️' }
  if (code <= 48) return { text: 'Neblina', icon: '🌫️' }
  if (code <= 57) return { text: 'Garoa', icon: '🌦️' }
  if (code <= 67) return { text: 'Chuva', icon: '🌧️' }
  if (code <= 77) return { text: 'Neve', icon: '❄️' }
  if (code <= 82) return { text: 'Pancadas de chuva', icon: '🌧️' }
  return { text: 'Tempestade', icon: '⛈️' }
}
