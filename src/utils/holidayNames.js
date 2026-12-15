// Nomes das datas em português, inglês e espanhol, para as mensagens prontas.
// Cada linha: [português, inglês, espanhol]
const names = [
  // feriados nacionais
  ['Confraternização Universal', "New Year's Day", 'Año Nuevo'],
  ['Carnaval', 'Carnival', 'Carnaval'],
  ['Sexta-feira Santa', 'Good Friday', 'Viernes Santo'],
  ['Domingo de Páscoa', 'Easter Sunday', 'Domingo de Pascua'],
  ['Dia de Tiradentes', 'Tiradentes', 'Día de Tiradentes'],
  ['Dia do Trabalhador', 'Labour Day', 'Día del Trabajador'],
  ['Corpus Christi', 'Corpus Christi', 'Corpus Christi'],
  ['Dia da Independência', 'Independence Day', 'Día de la Independencia'],
  ['Nossa Senhora Aparecida', 'Our Lady of Aparecida', 'Nuestra Señora Aparecida'],
  ['Dia de Finados', "All Souls' Day", 'Día de los Difuntos'],
  ['Proclamação da República', 'Republic Proclamation Day', 'Proclamación de la República'],
  ['Dia da Consciência Negra', 'Black Awareness Day', 'Día de la Conciencia Negra'],
  ['Natal', 'Christmas Day', 'Navidad'],

  // datas comerciais
  ['Dia do Consumidor', 'Consumer Day', 'Día del Consumidor'],
  ['Dia das Mães', "Mother's Day", 'Día de la Madre'],
  ['Dia dos Namorados', "Valentine's Day", 'Día de los Enamorados'],
  ['Dia dos Pais', "Father's Day", 'Día del Padre'],
  ['Dia do Cliente', 'Customer Day', 'Día del Cliente'],
  ['Dia das Crianças', "Children's Day", 'Día del Niño'],
  ['Dia de Reis', "Three Kings' Day", 'Día de Reyes'],
  ['Black Friday', 'Black Friday', 'Black Friday'],
  ['Cyber Monday', 'Cyber Monday', 'Cyber Monday'],
  ['Halloween', 'Halloween', 'Halloween'],
  ['Véspera de Natal', 'Christmas Eve', 'Nochebuena'],
  ['Véspera de Ano-Novo', "New Year's Eve", 'Nochevieja'],
]

const byPortuguese = new Map(names.map((row) => [row[0], row]))
const byEnglish = new Map(names.map((row) => [row[1], row]).reverse())

// Em inglês, alguns nomes precisam de "dia" ou "festa": "On Tiradentes Day"
function asDay(name) {
  if (name === 'Tiradentes') return 'Tiradentes Day'
  return name.startsWith('Our Lady') ? `the feast of ${name}` : name
}

// Nome da data no idioma da mensagem.
export function getHolidayName(holiday, lang, isSpanishCountry) {
  const { localName, name } = holiday

  if (holiday.countryCode !== 'BR') {
    if (lang === 'en') return name
    if (holiday.countryCode === 'PT' && lang === 'pt') return localName
    if (isSpanishCountry && lang === 'es') return localName
    return byEnglish.get(name)?.[lang === 'pt' ? 0 : 2] ?? localName
  }

  if (lang === 'pt') return localName
  if (lang === 'en') return asDay(name)
  return byPortuguese.get(localName)?.[2] ?? localName
}

// Artigo de cada nome, para as frases ficarem naturais ("feriado da Independência").
const articles = {
  pt: [
    [/^(d[ií]a|domingo|halloween)/i, 'o'],
    [/^(sexta|confrat|proclam|v[ée]spera|black|cyber)/i, 'a'],
  ],
  es: [
    [/^(d[íi]a|domingo|viernes|black|cyber|buen)/i, 'el'],
    [/^proclama/i, 'la'],
  ],
}

// { of: "do Dia das Mães", the: "o Dia das Mães" }; sem artigo: "de Natal", "Natal"
export function withArticle(name, lang) {
  const article = (articles[lang] ?? []).find(([pattern]) => pattern.test(name))?.[1]
  if (!article) return { of: `de ${name}`, the: name }
  if (lang === 'pt') return { of: `d${article} ${name}`, the: `${article} ${name}` }
  return { of: article === 'el' ? `del ${name}` : `de ${article} ${name}`, the: `${article} ${name}` }
}
