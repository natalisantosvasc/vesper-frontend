import { useEffect, useState } from 'react'
import { loadCities } from '../../utils/localHolidays.js'
import { states } from '../../utils/states.js'

// Estado e cidade do Brasil, escolhidos em listas: assim o nome fica sempre exato
// e o Vésper acha os feriados certos. (Usa as classes do formulário Meu negócio.)
function CityFields({ state, city, onChange }) {
  const [result, setResult] = useState({ state: '', names: [], error: false })

  useEffect(() => {
    if (!state) return undefined
    let ignore = false
    loadCities(state)
      .then((cities) => {
        if (!ignore) setResult({ state, names: Object.keys(cities), error: false })
      })
      .catch(() => {
        if (!ignore) setResult({ state, names: [], error: true })
      })
    return () => {
      ignore = true
    }
  }, [state])

  const isLoaded = result.state === state
  const names = isLoaded ? result.names : []
  let placeholder = 'Escolha a cidade'
  if (!state) placeholder = 'Escolha o estado primeiro'
  else if (!isLoaded) placeholder = 'Carregando cidades…'
  else if (result.error) placeholder = 'Não foi possível carregar'

  return (
    <div className="business-form__row">
      <label className="business-form__field">
        Estado
        <select
          className="business-form__input"
          value={state}
          onChange={(evt) => onChange({ state: evt.target.value, city: '' })}
        >
          <option value="">Escolha o estado</option>
          {states.map((item) => (
            <option key={item.uf} value={item.uf}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
      <label className="business-form__field">
        Cidade
        <select
          className="business-form__input"
          value={names.includes(city) ? city : ''}
          onChange={(evt) => onChange({ city: evt.target.value })}
          disabled={names.length === 0}
          required={names.length > 0}
        >
          <option value="">{placeholder}</option>
          {names.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default CityFields
