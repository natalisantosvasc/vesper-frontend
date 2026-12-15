// Aniversários da equipe: lista de pessoas salva no navegador (localStorage).
import { TEAM_STORAGE_KEY } from './constants.js'
import { downloadFile, readFromStorage, saveToStorage } from './download.js'

export function loadTeam() {
  return cleanTeam(readFromStorage(TEAM_STORAGE_KEY))
}

export function saveTeam(team) {
  return saveToStorage(TEAM_STORAGE_KEY, team)
}

const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

function isValidDay(day, month) {
  return (
    Number.isInteger(day) &&
    Number.isInteger(month) &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= daysInMonth[month - 1]
  )
}

function personId(name, day, month) {
  return `${name}-${day}-${month}`
}

// Só deixa passar pessoas com nome e data de verdade (sem repetir).
export function cleanTeam(list) {
  const ids = new Set()
  return (Array.isArray(list) ? list : [])
    .map((person) => ({
      name: typeof person?.name === 'string' ? person.name.trim().slice(0, 40) : '',
      day: Number(person?.day),
      month: Number(person?.month),
    }))
    .filter((person) => person.name && isValidDay(person.day, person.month))
    .map((person) => ({ id: personId(person.name, person.day, person.month), ...person }))
    .filter((person) => !ids.has(person.id) && ids.add(person.id))
}

// Modelo da planilha que a pessoa baixa, preenche e envia.
export const csvTemplate = 'nome;aniversario\nAna Souza;14/12\nCarlos Lima;03/05\n'

// O mesmo modelo em linhas e colunas, para mostrar na tela.
export const templateRows = csvTemplate
  .trim()
  .split('\n')
  .map((line) => line.split(';'))

export function downloadTemplate() {
  // o "\uFEFF" faz o Excel abrir os acentos certinho
  downloadFile('modelo-aniversarios.csv', '\uFEFF' + csvTemplate, 'text/csv;charset=utf-8')
}

const monthNames = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

// Aceita "14/12", "14/12/1990", "1990-12-14" ou "14/dez" (o Excel troca
// "14/12" por "14/dez" ao salvar). Devolve { day, month } ou null.
export function parseBirthday(text) {
  const value = text.trim()
  let day
  let month
  const br = value.match(/^(\d{1,2})[/.-](\d{1,2})(?:[/.-]\d{2,4})?$/)
  const iso = value.match(/^\d{4}-(\d{1,2})-(\d{1,2})$/)
  const named = value.toLowerCase().match(/^(\d{1,2})[/.-]([a-z]{3})\.?(?:[/.-]\d{2,4})?$/)
  if (iso) {
    month = Number(iso[1])
    day = Number(iso[2])
  } else if (br) {
    day = Number(br[1])
    month = Number(br[2])
  } else if (named) {
    day = Number(named[1])
    month = monthNames.indexOf(named[2]) + 1 // nome desconhecido vira 0 (inválido)
  } else {
    return null
  }
  if (!isValidDay(day, month)) return null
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
    people.push({ id: personId(name, birthday.day, birthday.month), name: name.slice(0, 40), ...birthday })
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
