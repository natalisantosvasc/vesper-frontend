// Consulta de CNPJ pela BrasilAPI (gratuita, sem chave).
// Documentação: https://brasilapi.com.br/docs#tag/CNPJ
import { CNPJ_API_URL, REQUEST_TIMEOUT_MS } from './constants.js'

// Desde julho de 2026 a Receita Federal também cria CNPJs com letras
// (ex.: "12.ABC.345/01DE-35"). As 12 primeiras posições podem ter letras;
// os 2 dígitos verificadores no final são sempre números.

// Deixa só letras e números, em maiúsculas: "00.000.000/0001-91" -> "00000000000191"
export function onlyDigits(value) {
  return value.toUpperCase().replace(/[^0-9A-Z]/g, '')
}

// "00000000000191" -> "00.000.000/0001-91" (vai formatando enquanto digita)
export function formatCnpj(value) {
  const chars = onlyDigits(value).slice(0, 14)
  const base = chars.slice(0, 12)
  const check = chars.slice(12).replace(/\D/g, '')
  return (base + check)
    .replace(/^(\w{2})(\w)/, '$1.$2')
    .replace(/^(\w{2})\.(\w{3})(\w)/, '$1.$2.$3')
    .replace(/\.(\w{3})(\w)/, '.$1/$2')
    .replace(/(\w{4})(\w)/, '$1-$2')
}

// Confere os 2 dígitos verificadores (assim nem chamamos a API com CNPJ errado).
// Cada letra vale o código dela menos 48 (A = 17, B = 18...), como manda a Receita.
export function isValidCnpj(value) {
  const digits = onlyDigits(value)
  if (!/^[0-9A-Z]{12}\d{2}$/.test(digits) || /^(\w)\1+$/.test(digits)) return false

  function checkDigit(length) {
    const weights = length === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    const sum = weights.reduce((total, weight, index) => total + (digits.charCodeAt(index) - 48) * weight, 0)
    const rest = sum % 11
    return rest < 2 ? 0 : 11 - rest
  }

  return checkDigit(12) === Number(digits[12]) && checkDigit(13) === Number(digits[13])
}

function formatPhone(phone) {
  const digits = (phone || '').replace(/\D/g, '')
  if (digits.length < 10) return null
  return `(${digits.slice(0, 2)}) ${digits.slice(2, -4)}-${digits.slice(-4)}`
}

export function getCompany(cnpj) {
  return fetch(`${CNPJ_API_URL}/${onlyDigits(cnpj)}`, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  }).then((res) => {
    if (res.status === 404) return Promise.reject(new Error('not-found'))
    if (!res.ok) return Promise.reject(new Error('network'))
    return res.json().then((data) => ({
      cnpj: formatCnpj(data.cnpj),
      name: data.razao_social,
      tradeName: data.nome_fantasia || null,
      status: data.descricao_situacao_cadastral,
      isActive: data.descricao_situacao_cadastral === 'ATIVA',
      openedAt: data.data_inicio_atividade,
      activity: data.cnae_fiscal_descricao,
      city: [data.municipio, data.uf].filter(Boolean).join(' - '),
      phone: formatPhone(data.ddd_telefone_1),
    }))
  })
}
