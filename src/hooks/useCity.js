import { useEffect, useState } from 'react'
import { loadCities } from '../utils/localHolidays.js'

// Feriados da cidade do "Meu negócio".
// status: 'none' (sem cidade cadastrada), 'loading', 'ready' ou 'error'
export function useCity({ countryCode, state, city }) {
  const key = countryCode === 'BR' && state && city ? `${state}-${city}` : null
  const [result, setResult] = useState({ key: null, status: 'loading', data: null })

  useEffect(() => {
    if (!key) return undefined
    let ignore = false
    loadCities(state)
      .then((cities) => {
        if (!ignore) setResult({ key, status: 'ready', data: cities[city] ?? null })
      })
      .catch(() => {
        if (!ignore) setResult({ key, status: 'error', data: null })
      })
    return () => {
      ignore = true
    }
  }, [key, state, city])

  if (!key) return { status: 'none', data: null }
  return result.key === key ? result : { status: 'loading', data: null }
}
