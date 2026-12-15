import { useEffect, useState } from 'react'
import {
  describeWeather,
  getForecast,
  getWeather,
  searchCities,
} from '../../utils/weatherApi.js'
import { getWeatherTips } from '../../utils/weatherTips.js'
import {
  COLD_LIMIT,
  DEFAULT_CITY,
  HOT_LIMIT,
  RAIN_LIMIT,
  SUGGEST_DELAY_MS,
} from '../../utils/constants.js'
import { getState } from '../../utils/states.js'
import { parseDate } from '../../utils/dates.js'
import Preloader from '../Preloader/Preloader.jsx'
import Icon from '../Icon/Icon.jsx'
import './Weather.css'

function shortDay(dateKey) {
  const text = parseDate(dateKey).toLocaleDateString('pt-BR', { weekday: 'short' })
  return text.replace('.', '')
}

// Página Clima: previsão da semana com dicas para o negócio.
function Weather({ business }) {
  const startCity = business.city || DEFAULT_CITY
  const stateName = getState(business.state)?.name
  const [query, setQuery] = useState(startCity)
  // Cidade escolhida. Na abertura só temos o nome; depois, a cidade escolhida na lista.
  const [place, setPlace] = useState({ name: startCity })
  // "attempt" muda quando a pessoa clica em "Tentar de novo" (refaz a mesma busca)
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })

  // Sugestões de cidade enquanto a pessoa digita
  const [suggestions, setSuggestions] = useState({ key: null, places: [] })
  const [isListOpen, setIsListOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [hint, setHint] = useState('')

  const searchKey = `${place.id ?? place.name}-${attempt}`
  const isLoading = result.key !== searchKey
  const typed = query.trim()
  const places = suggestions.key === typed ? suggestions.places : []
  const isSuggesting = isListOpen && typed.length >= 2 && suggestions.key !== typed
  const showList = isListOpen && typed.length >= 2 && suggestions.key === typed

  useEffect(() => {
    let ignore = false
    const request = place.latitude
      ? getForecast(place)
      : getWeather(place.name, business.countryCode, stateName)
    request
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
  }, [place, searchKey, business.countryCode, stateName])

  // Espera a pessoa parar de digitar um pouquinho e busca as cidades parecidas.
  useEffect(() => {
    if (!isListOpen || typed.length < 2) return undefined
    let ignore = false
    const timer = setTimeout(() => {
      searchCities(typed, business.countryCode)
        .then((found) => {
          if (!ignore) setSuggestions({ key: typed, places: found })
        })
        .catch(() => {
          if (!ignore) setSuggestions({ key: typed, places: [] })
        })
    }, SUGGEST_DELAY_MS)
    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [typed, isListOpen, business.countryCode])

  function handleQueryChange(evt) {
    setQuery(evt.target.value)
    setIsListOpen(true)
    setActiveIndex(-1)
    setHint('')
  }

  function choosePlace(chosen) {
    setPlace(chosen)
    setQuery(chosen.name)
    setIsListOpen(false)
    setActiveIndex(-1)
    setHint('')
  }

  // Setas para andar na lista, Enter escolhe, Esc fecha.
  function handleKeyDown(evt) {
    if (!showList || places.length === 0) return
    if (evt.key === 'ArrowDown') {
      evt.preventDefault()
      setActiveIndex((index) => (index + 1) % places.length)
    } else if (evt.key === 'ArrowUp') {
      evt.preventDefault()
      setActiveIndex((index) => (index <= 0 ? places.length - 1 : index - 1))
    } else if (evt.key === 'Escape') {
      setIsListOpen(false)
    }
  }

  function handleSubmit(evt) {
    evt.preventDefault()
    if (activeIndex >= 0 && places[activeIndex]) {
      choosePlace(places[activeIndex])
      return
    }
    // Sem escolher na lista, não busca: pede para a pessoa confirmar a cidade.
    setIsListOpen(true)
    setHint(
      showList && places.length === 0
        ? 'Não encontramos essa cidade. Confira o nome.'
        : 'Escolha a cidade certa na lista.',
    )
  }

  const { data, error } = result
  const today = data && describeWeather(data.current.code)

  return (
    <main className="weather">
      <h1 className="weather__title">Clima</h1>
      <p className="weather__subtitle">A previsão da semana com dicas para o seu negócio</p>

      <form className="weather__search" onSubmit={handleSubmit} role="search">
        <div className="weather__field">
          <label className="visually-hidden" htmlFor="weather-city">
            Cidade
          </label>
          <input
            id="weather-city"
            className="weather__input"
            value={query}
            onChange={handleQueryChange}
            onKeyDown={handleKeyDown}
            onBlur={() => setIsListOpen(false)}
            placeholder="Digite sua cidade"
            maxLength={60}
            minLength={2}
            required
            autoComplete="off"
            role="combobox"
            aria-expanded={showList}
            aria-controls="weather-cities"
            aria-autocomplete="list"
            aria-activedescendant={activeIndex >= 0 ? `weather-city-${activeIndex}` : undefined}
          />
          {isSuggesting && <p className="weather__suggest-status">Procurando cidades…</p>}
          {showList && (
            <ul className="weather__suggestions" id="weather-cities" role="listbox">
              {places.length === 0 && (
                <li className="weather__suggestion weather__suggestion_empty">
                  Nenhuma cidade encontrada
                </li>
              )}
              {places.map((item, index) => (
                <li
                  key={item.id}
                  id={`weather-city-${index}`}
                  className={
                    index === activeIndex
                      ? 'weather__suggestion weather__suggestion_active'
                      : 'weather__suggestion'
                  }
                  role="option"
                  aria-selected={index === activeIndex}
                  // mousedown (e não click) para escolher antes do campo perder o foco
                  onMouseDown={(evt) => {
                    evt.preventDefault()
                    choosePlace(item)
                  }}
                >
                  <Icon name="pin" size={18} className="weather__suggestion-icon" />
                  <span className="weather__suggestion-name">{item.name}</span>
                  <span className="weather__suggestion-region">{item.region}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button type="submit" className="weather__button">
          Buscar
        </button>
      </form>
      {hint && <p className="weather__hint">{hint}</p>}

      {isLoading && <Preloader />}

      {!isLoading && error === 'not-found' && (
        <p className="weather__error">Não encontramos “{place.name}”. Digite outra cidade e escolha na lista.</p>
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
              <span className="weather__icon">
                <Icon name={today.icon} size={56} />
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
                <li className="weather__rule">
                  <Icon name="rain" size={14} /> Chuva: {RAIN_LIMIT}% ou mais</li>
                <li className="weather__rule">
                  <Icon name="flame" size={14} /> Calor: {HOT_LIMIT}° ou mais</li>
                <li className="weather__rule">
                  <Icon name="snowflake" size={14} /> Frio: {COLD_LIMIT}° ou menos</li>
              </ul>
              <ul className="weather__tips-list">
                {getWeatherTips(data.days, business).map((tip) => (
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
                  <Icon name={info.icon} size={36} className="weather__day-icon" label={info.text} />
                  <p className="weather__day-temp">
                    {day.max}° <span className="weather__day-min">{day.min}°</span>
                  </p>
                  <p className="weather__day-rain">
                    <Icon name="droplet" size={14} /> {day.rain}%
                  </p>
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
