import { useEffect, useState } from 'react'
import { describeWeather, getWeather } from '../../utils/weatherApi.js'
import { COLD_LIMIT, HOT_LIMIT, RAIN_LIMIT, getWeatherTips } from '../../utils/weatherTips.js'
import { parseDate } from '../../utils/dates.js'
import Preloader from '../Preloader/Preloader.jsx'
import './Weather.css'

const DEFAULT_CITY = 'São Paulo'

function shortDay(dateKey) {
  const text = parseDate(dateKey).toLocaleDateString('pt-BR', { weekday: 'short' })
  return text.replace('.', '')
}

// Página Clima: previsão da semana com dicas para o negócio.
function Weather({ business }) {
  const startCity = business.city || DEFAULT_CITY
  const [query, setQuery] = useState(startCity)
  const [city, setCity] = useState(startCity)
  // "attempt" muda quando a pessoa clica em "Tentar de novo" (refaz a mesma busca)
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })

  const searchKey = `${city}-${attempt}`
  const isLoading = result.key !== searchKey

  useEffect(() => {
    let ignore = false
    getWeather(city, business.countryCode)
      .then((data) => {
        if (!ignore) setResult({ key: searchKey, data, error: null })
      })
      .catch((err) => {
        if (!ignore) {
          const error = err.message === 'not-found' ? 'not-found' : 'network'
          setResult({ key: searchKey, data: null, error })
        }
      })
    return () => {
      ignore = true
    }
  }, [city, searchKey, business.countryCode])

  function handleSubmit(evt) {
    evt.preventDefault()
    if (!query.trim()) return
    setCity(query.trim())
    setAttempt((value) => value + 1)
  }

  const { data, error } = result
  const today = data && describeWeather(data.current.code)

  return (
    <main className="weather">
      <h1 className="weather__title">Clima</h1>
      <p className="weather__subtitle">A previsão da semana com dicas para o seu negócio</p>

      <form className="weather__search" onSubmit={handleSubmit} role="search">
        <label className="visually-hidden" htmlFor="weather-city">
          Cidade
        </label>
        <input
          id="weather-city"
          className="weather__input"
          value={query}
          onChange={(evt) => setQuery(evt.target.value)}
          placeholder="Digite sua cidade"
          maxLength={60}
        />
        <button type="submit" className="weather__button">
          Buscar
        </button>
      </form>

      {isLoading && <Preloader />}

      {!isLoading && error === 'not-found' && (
        <p className="weather__error">Não encontramos “{city}”. Confira o nome da cidade.</p>
      )}

      {!isLoading && error === 'network' && (
        <div className="weather__error">
          <p>Não foi possível carregar a previsão. Verifique sua conexão.</p>
          <button
            type="button"
            className="weather__retry"
            onClick={() => setAttempt((value) => value + 1)}
          >
            Tentar de novo
          </button>
        </div>
      )}

      {!isLoading && data && (
        <>
          <div className="weather__top">
            <section className="weather__today">
              <span className="weather__icon" aria-hidden="true">
                {today.icon}
              </span>
              <div>
                <p className="weather__place">
                  {data.place.name} · <span className="weather__region">{data.place.region}</span>
                </p>
                <p className="weather__temp">{data.current.temperature}°</p>
                <p className="weather__desc">{today.text}</p>
                <p className="weather__details">
                  Máx {data.days[0].max}° · Mín {data.days[0].min}° · Umidade{' '}
                  {data.current.humidity}% · Chuva {data.days[0].rain}%
                </p>
              </div>
            </section>

            <section className="weather__tips">
              <h2 className="weather__tips-title">Dicas para o seu negócio</h2>
              <ul className="weather__rules" aria-label="Quando as dicas aparecem">
                <li className="weather__rule">🌧️ Chuva: {RAIN_LIMIT}% ou mais</li>
                <li className="weather__rule">🔥 Calor: {HOT_LIMIT}° ou mais</li>
                <li className="weather__rule">🧥 Frio: {COLD_LIMIT}° ou menos</li>
              </ul>
              <ul className="weather__tips-list">
                {getWeatherTips(data.days).map((tip) => (
                  <li key={tip} className="weather__tip">
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <h2 className="weather__week-title">Próximos 7 dias</h2>
          <ul className="weather__week">
            {data.days.map((day) => {
              const info = describeWeather(day.code)
              return (
                <li key={day.date} className="weather__day">
                  <p className="weather__day-name">{shortDay(day.date)}</p>
                  <span className="weather__day-icon" role="img" aria-label={info.text}>
                    {info.icon}
                  </span>
                  <p className="weather__day-temp">
                    {day.max}° <span className="weather__day-min">{day.min}°</span>
                  </p>
                  <p className="weather__day-rain">💧 {day.rain}%</p>
                </li>
              )
            })}
          </ul>
        </>
      )}

      <p className="weather__credits">
        Previsão fornecida pela{' '}
        <a href="https://open-meteo.com" target="_blank" rel="noreferrer">
          Open-Meteo
        </a>
      </p>
    </main>
  )
}

export default Weather
