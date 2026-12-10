// Aniversários da equipe: lista de pessoas salva no navegador (localStorage).
import { TEAM_STORAGE_KEY } from './constants.js'

export function loadTeam() {
  try {
    const saved = JSON.parse(localStorage.getItem(TEAM_STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function saveTeam(team) {
  localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(team))
}

// Modelo da planilha que a pessoa baixa, preenche e envia.
export const csvTemplate = 'nome;aniversario\nAna Souza;14/12\nCarlos Lima;03/05\n'

export function downloadTemplate() {
  // o "\uFEFF" faz o Excel abrir os acentos certinho
  const blob = new Blob(['\uFEFF' + csvTemplate], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'modelo-aniversarios.csv'
  link.click()
  URL.revokeObjectURL(url)
}

// Aceita "14/12", "14/12/1990" ou "1990-12-14". Devolve { day, month } ou null.
export function parseBirthday(text) {
  const value = text.trim()
  let day
  let month
  const br = value.match(/^(\d{1,2})[/.-](\d{1,2})(?:[/.-]\d{2,4})?$/)
  const iso = value.match(/^\d{4}-(\d{1,2})-(\d{1,2})$/)
  if (iso) {
    month = Number(iso[1])
    day = Number(iso[2])
  } else if (br) {
    day = Number(br[1])
    month = Number(br[2])
  } else {
    return null
  }
  const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) return null
  return { day, month }
}

// Lê o texto do CSV. Devolve as pessoas válidas e as linhas com erro.
export function parseTeamCsv(text) {
  const people = []
  const errors = []
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/)

  lines.forEach((line, index) => {
    if (!line.trim()) return
    const [name = '', date = ''] = line.split(/[;,\t]/).map((cell) => cell.trim())
    // pula o cabeçalho ("nome;aniversario")
    if (index === 0 && name.toLowerCase() === 'nome') return
    const birthday = parseBirthday(date)
    if (!name || !birthday) {
      errors.push(index + 1)
      return
    }
    people.push({ id: `${name}-${birthday.day}-${birthday.month}`, name, ...birthday })
  })

  return { people, errors }
}

function toKey(year, month, day) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function isLeap(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

// Aniversários de um ano, no mesmo formato dos feriados.
export function getBirthdays(team, year) {
  return team.map((person) => {
    // quem faz aniversário em 29/02 comemora em 28/02 nos anos que não são bissextos
    const day = person.month === 2 && person.day === 29 && !isLeap(year) ? 28 : person.day
    const date = toKey(year, person.month, day)
    return {
      id: `birthday-${person.id}-${year}`,
      date,
      localName: `Aniversário de ${person.name}`,
      name: `${person.name}'s birthday`,
      person: person.name,
      types: ['Birthday'],
      kind: 'birthday',
    }
  })
}
