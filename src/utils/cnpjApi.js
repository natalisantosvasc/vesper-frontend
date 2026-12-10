// Consulta de CNPJ pela BrasilAPI (gratuita, sem chave).
// Documentação: https://brasilapi.com.br/docs#tag/CNPJ
const BASE_URL = 'https://brasilapi.com.br/api/cnpj/v1'

// Deixa só os números: "00.000.000/0001-91" -> "00000000000191"
export function onlyDigits(value) {
  return value.replace(/\D/g, '')
}

// "00000000000191" -> "00.000.000/0001-91" (vai formatando enquanto digita)
export function formatCnpj(value) {
  const digits = onlyDigits(value).slice(0, 14)
  return digits
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2')
}

// Confere os 2 dígitos verificadores (assim nem chamamos a API com CNPJ errado).
export function isValidCnpj(value) {
  const digits = onlyDigits(value)
  if (digits.length !== 14 || /^(\d)\1+$/.test(digits)) return false

  function checkDigit(length) {
    const weights = length === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    const sum = weights.reduce((total, weight, index) => total + Number(digits[index]) * weight, 0)
    const rest = sum % 11
    return rest < 2 ? 0 : 11 - rest
  }

  return checkDigit(12) === Number(digits[12]) && checkDigit(13) === Number(digits[13])
}

function formatPhone(phone) {
  const digits = onlyDigits(phone || '')
  if (digits.length < 10) return null
  return `(${digits.slice(0, 2)}) ${digits.slice(2, -4)}-${digits.slice(-4)}`
}

export function getCompany(cnpj) {
  return fetch(`${BASE_URL}/${onlyDigits(cnpj)}`).then((res) => {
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
