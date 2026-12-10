// Datas comerciais do Brasil (não vêm da API: são calculadas aqui).
function toKey(year, month, day) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

// n-ésimo dia da semana do mês (weekday: 0 = domingo). Ex.: 2º domingo de maio.
function nthWeekday(year, month, weekday, n) {
  const first = new Date(year, month - 1, 1).getDay()
  const day = 1 + ((weekday - first + 7) % 7) + (n - 1) * 7
  return toKey(year, month, day)
}

// Black Friday: a sexta depois da 4ª quinta-feira de novembro.
function blackFriday(year) {
  const thanksgiving = Number(nthWeekday(year, 11, 4, 4).slice(-2))
  return toKey(year, 11, thanksgiving + 1)
}

export function getCommercialDates(year) {
  const dates = [
    { date: toKey(year, 3, 15), localName: 'Dia do Consumidor', name: 'Consumer Day' },
    { date: nthWeekday(year, 5, 0, 2), localName: 'Dia das Mães', name: "Mother's Day" },
    { date: toKey(year, 6, 12), localName: 'Dia dos Namorados', name: "Valentine's Day" },
    { date: nthWeekday(year, 8, 0, 2), localName: 'Dia dos Pais', name: "Father's Day" },
    { date: toKey(year, 9, 15), localName: 'Dia do Cliente', name: 'Customer Day' },
    { date: toKey(year, 10, 12), localName: 'Dia das Crianças', name: "Children's Day" },
    { date: blackFriday(year), localName: 'Black Friday', name: 'Black Friday' },
    { date: toKey(year, 12, 24), localName: 'Véspera de Natal', name: 'Christmas Eve' },
    { date: toKey(year, 12, 31), localName: 'Véspera de Ano-Novo', name: "New Year's Eve" },
  ]
  return dates.map((item) => ({
    ...item,
    id: `BR-${item.date}-${item.name}`,
    countryCode: 'BR',
    types: ['Commercial'],
    kind: 'commercial',
  }))
}

// Junta feriados e datas comerciais em ordem de data.
export function mergeByDate(...lists) {
  return lists.flat().sort((a, b) => a.date.localeCompare(b.date))
}
