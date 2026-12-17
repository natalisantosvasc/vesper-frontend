// Nomes das datas em português, inglês e espanhol, para as mensagens prontas.
import { languageForCountry } from './languages.js'

// Cada linha: [português, inglês, espanhol]
const names = [
  // nacionais e pontos facultativos
  ['Confraternização Universal', "New Year's Day", 'Año Nuevo'],
  ['Carnaval', 'Carnival', 'Carnaval'],
  ['Quarta-feira de Cinzas', 'Ash Wednesday', 'Miércoles de Ceniza'],
  ['Sexta-feira Santa', 'Good Friday', 'Viernes Santo'],
  ['Dia de Tiradentes', 'Tiradentes', 'Día de Tiradentes'],
  ['Dia do Trabalhador', 'Labour Day', 'Día del Trabajador'],
  ['Corpus Christi', 'Corpus Christi', 'Corpus Christi'],
  ['Dia da Independência', 'Independence Day', 'Día de la Independencia'],
  ['Nossa Senhora Aparecida', 'Our Lady of Aparecida', 'Nuestra Señora Aparecida'],
  ['Dia do Servidor Público', "Public Servants' Day", 'Día del Empleado Público'],
  ['Dia de Finados', "All Souls' Day", 'Día de los Difuntos'],
  [
    'Proclamação da República',
    'Republic Proclamation Day',
    'Proclamación de la República',
  ],
  [
    'Dia da Consciência Negra',
    'Black Awareness Day',
    'Día de la Conciencia Negra',
  ],
  ['Natal', 'Christmas Day', 'Navidad'],

  // datas comerciais
  ['Dia do Consumidor', 'Consumer Day', 'Día del Consumidor'],
  ['Páscoa', 'Easter', 'Pascua'],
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

  // estaduais
  ['Dia do Católico', "Catholics' Day", 'Día del Católico'],
  ['Dia do Evangélico', "Evangelicals' Day", 'Día del Evangélico'],
  ['Dia Internacional da Mulher', "International Women's Day", 'Día Internacional de la Mujer'],
  ['Aniversário do Acre', "Acre's anniversary", 'aniversario de Acre'],
  ['Dia da Amazônia', 'Amazon Day', 'Día de la Amazonia'],
  ['Tratado de Petrópolis', 'Treaty of Petrópolis Day', 'Día del Tratado de Petrópolis'],
  [
    'Emancipação Política de Alagoas',
    'Alagoas Emancipation Day',
    'Día de la Emancipación de Alagoas',
  ],
  ['Criação do Território do Amapá', 'Amapá Territory Day', 'Día del Territorio de Amapá'],
  ['Elevação do Amazonas a província', 'Amazonas Day', 'Día de Amazonas'],
  ['Independência da Bahia', 'Bahia Independence Day', 'Día de la Independencia de Bahía'],
  ['Data Magna do Ceará', 'Ceará State Day', 'Día de Ceará'],
  ['Data Magna de Minas Gerais', 'Minas Gerais State Day', 'Día de Minas Gerais'],
  ['Fundação da Cidade de Goiás', 'Goiás Foundation Day', 'Día de la Fundación de Goiás'],
  [
    'Adesão do Maranhão à Independência',
    'Maranhão Independence Day',
    'Día de la Independencia de Maranhão',
  ],
  ['Adesão do Pará à Independência', 'Pará Independence Day', 'Día de la Independencia de Pará'],
  ['Criação do Estado', 'State Foundation Day', 'Día de la Creación del Estado'],
  ['Fundação da Paraíba', 'Paraíba Foundation Day', 'Día de la Fundación de Paraíba'],
  ['Revolução Pernambucana', 'Pernambuco Revolution Day', 'Día de la Revolución de Pernambuco'],
  ['Dia do Piauí', 'Piauí Day', 'Día de Piauí'],
  ['Mártires de Cunhaú e Uruaçu', 'Martyrs of Cunhaú and Uruaçu Day', 'Día de los Mártires'],
  ['Revolução Farroupilha', 'Farroupilha Revolution Day', 'Día de la Revolución Farroupilha'],
  ['Dia de Santa Catarina', 'Santa Catarina Day', 'Día de Santa Catarina'],
  [
    'Santa Catarina de Alexandria',
    'Saint Catherine of Alexandria',
    'Santa Catalina de Alejandría',
  ],
  [
    'Revolução Constitucionalista',
    'Constitutionalist Revolution Day',
    'Día de la Revolución Constitucionalista',
  ],
  ['Emancipação Política de Sergipe', 'Sergipe Emancipation Day', 'Día de la Emancipación de Sergipe'],
  ['Nossa Senhora da Natividade', 'Our Lady of the Nativity', 'Nuestra Señora de la Natividad'],

  // santos e festas mais comuns nas cidades
  ['São José', 'Saint Joseph', 'San José'],
  ['São João', 'Saint John', 'San Juan'],
  ['São João Batista', 'Saint John the Baptist', 'San Juan Bautista'],
  ['São Pedro', 'Saint Peter', 'San Pedro'],
  ['São Tiago', 'Saint James', 'Santiago Apóstol'],
  ['São Jorge', 'Saint George', 'San Jorge'],
  ['São Sebastião', 'Saint Sebastian', 'San Sebastián'],
  ['São Francisco', 'Saint Francis', 'San Francisco'],
  ['São Francisco de Assis', 'Saint Francis of Assisi', 'San Francisco de Asís'],
  ['São Benedito', 'Saint Benedict', 'San Benito'],
  ['São Cristóvão', 'Saint Christopher', 'San Cristóbal'],
  ['Santo Antônio', 'Saint Anthony', 'San Antonio'],
  ['Santos Reis', "Three Kings' Day", 'Día de Reyes'],
  ['Santa Luzia', 'Saint Lucy', 'Santa Lucía'],
  ['Santa Bárbara', 'Saint Barbara', 'Santa Bárbara'],
  ['Santa Rita de Cássia', 'Saint Rita of Cascia', 'Santa Rita de Casia'],
  ["Sant'Ana", 'Saint Anne', 'Santa Ana'],
  ['Imaculada Conceição', 'Immaculate Conception', 'Inmaculada Concepción'],
  ['Nossa Senhora da Conceição', 'Immaculate Conception', 'Inmaculada Concepción'],
  ['Nossa Senhora Imaculada Conceição', 'Immaculate Conception', 'Inmaculada Concepción'],
  ['Assunção de Nossa Senhora', 'Assumption of Mary', 'Asunción de la Virgen'],
  ['Nossa Senhora da Assunção', 'Assumption of Mary', 'Asunción de la Virgen'],
  ['Nossa Senhora da Penha', 'Our Lady of Penha', 'Nuestra Señora de la Peña'],
  ['Nossa Senhora do Carmo', 'Our Lady of Mount Carmel', 'Nuestra Señora del Carmen'],
  ['Nossa Senhora do Rosário', 'Our Lady of the Rosary', 'Nuestra Señora del Rosario'],
  ['Nossa Senhora das Dores', 'Our Lady of Sorrows', 'Nuestra Señora de los Dolores'],
  ['Nossa Senhora de Fátima', 'Our Lady of Fátima', 'Nuestra Señora de Fátima'],
  ['Nossa Senhora das Graças', 'Our Lady of Graces', 'Nuestra Señora de las Gracias'],
  ['Nossa Senhora dos Navegantes', 'Our Lady of Navigators', 'Nuestra Señora de los Navegantes'],
  ['Nossa Senhora Auxiliadora', 'Our Lady Help of Christians', 'María Auxiliadora'],
  ['Sagrado Coração de Jesus', 'Sacred Heart of Jesus', 'Sagrado Corazón de Jesús'],
  ['Dia da Reforma', 'Reformation Day', 'Día de la Reforma'],
  ['Dia da Reforma Protestante', 'Reformation Day', 'Día de la Reforma'],
]

// Feriados de outros países que a API às vezes só traz em inglês.
const foreignNames = [
  ["National Heroes' Day", 'Dia dos Heróis Nacionais', 'Día de los Héroes Nacionales'],
  ["International Workers' Day", 'Dia do Trabalhador', 'Día del Trabajador'],
  ['Maundy Thursday', 'Quinta-feira Santa', 'Jueves Santo'],
  ['Holy Thursday', 'Quinta-feira Santa', 'Jueves Santo'],
  ['Holy Saturday', 'Sábado Santo', 'Sábado Santo'],
  ['Easter Sunday', 'Domingo de Páscoa', 'Domingo de Pascua'],
  ['Easter Monday', 'Segunda-feira de Páscoa', 'Lunes de Pascua'],
  ['Whit Monday', 'Segunda-feira de Pentecostes', 'Lunes de Pentecostés'],
  ['Assumption Day', 'Assunção de Nossa Senhora', 'Asunción de la Virgen'],
  ["All Saints' Day", 'Dia de Todos os Santos', 'Día de Todos los Santos'],
  ['Epiphany', 'Dia de Reis', 'Día de Reyes'],
  ["St. Stephen's Day", 'Dia de Santo Estêvão', 'Día de San Esteban'],
  ["President's Day", 'Dia do Presidente', 'Día del Presidente'],
  ['Freedom Day', 'Dia da Liberdade', 'Día de la Libertad'],
  ['Constitution Day', 'Dia da Constituição', 'Día de la Constitución'],
  ['Army Day', 'Dia do Exército', 'Día del Ejército'],
  ['Revolution Day', 'Dia da Revolução', 'Día de la Revolución'],
  ['National Holiday', 'Dia Nacional', 'Día Nacional'],
  ["America's Day", 'Dia das Américas', 'Día de las Américas'],
  ['Columbus Day', 'Dia de Colombo', 'Descubrimiento de América'],
  [
    "Francisco Morazán's Day/Soldier's Day",
    'Dia de Francisco Morazán',
    'Día de Francisco Morazán',
  ],
].map(([english, portuguese, spanish]) => [portuguese, english, spanish])

const genericName = { pt: 'feriado municipal', en: 'the local holiday', es: 'feriado municipal' }
const cityNames = [
  [/padroeir/, { en: "the patron saint's day", es: 'día del santo patrono' }],
  [/anivers|emancipa|^cidade$/, { en: "the city's anniversary", es: 'aniversario de la ciudad' }],
]

// "Dia de São José, Padroeiro da Cidade" -> "sao jose"
function simplify(name) {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/,? padroeir.*$/, '')
    .replace(/^dia d[aeo]s? /, '')
    .trim()
}

const byPortuguese = new Map(names.map((row) => [simplify(row[0]), row]))
const byEnglish = new Map([...names, ...foreignNames].map((row) => [row[1], row]).reverse())

function translate(name, lang) {
  return byEnglish.get(name)?.[lang === 'pt' ? 0 : 2]
}

// Países de língua inglesa com nomes próprios (ex.: "Labor Day" nos Estados Unidos).
const ownEnglishNames = ['US', 'GB', 'AU', 'JM', 'BS', 'TT']

// Nome do feriado como aparece na tela, no idioma do país (a regra está em languages.js).
// "localName" é o nome que a API dá na língua de lá; "name" é o nome em inglês.
export function getDisplayName({ localName, name, countryCode }) {
  const lang = languageForCountry(countryCode)
  if (lang === 'en') return ownEnglishNames.includes(countryCode) ? localName : name
  // a API às vezes não tem o nome na língua de lá (Andorra vem em catalão)
  const isForeign = localName === name || byEnglish.has(localName) || countryCode === 'AD'
  return (isForeign && translate(name, lang)) || localName
}

// Nome de santo vira o "dia de": "Saint Anthony" -> "Saint Anthony's Day"
function asDay(name, lang) {
  if (lang === 'es') return /^(San|Santa|Santiago) /.test(name) ? `Día de ${name}` : name
  if (name === 'Tiradentes') return 'Tiradentes Day'
  if (name.startsWith('Saint ')) return `${name}'s Day`
  if (name.startsWith('Our Lady')) return `the feast of ${name}`
  return /^(Immaculate|Assumption|Sacred)/.test(name) ? `the feast of the ${name}` : name
}

// Nome da data no idioma da mensagem.
export function getHolidayName(holiday, lang) {
  const { localName, name, scope } = holiday

  if (holiday.countryCode !== 'BR') {
    if (lang === languageForCountry(holiday.countryCode)) return localName
    if (lang === 'en') return name
    return translate(name, lang) ?? localName
  }

  if (localName === 'Feriado municipal') return genericName[lang]
  if (lang === 'pt') {
    return localName.replace(/^Aniversário/, 'aniversário').replace(/, padroeir.*$/i, '')
  }
  if (lang === 'en' && (scope === 'national' || !scope)) return asDay(name, lang)
  const row = byPortuguese.get(simplify(localName))
  if (row) return asDay(row[lang === 'en' ? 1 : 2], lang)
  // nome que não está na lista (ex.: adicionado pela pessoa)
  const simple = localName.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const match = cityNames.find(([pattern]) => pattern.test(simple) || pattern.test(simplify(localName)))
  return match ? match[1][lang] : genericName[lang]
}

// Artigo de cada nome, para as frases ficarem naturais ("feriado da Independência").
const articles = {
  pt: [
    [/^(d[ií]a|domingo|s[áa]bado|anivers|tratado|halloween)/i, 'o'],
    [
      /^(segunda|quarta|quinta|sexta|confrat|proclam|revolu|independ|data|emancip|ades|funda|cria|eleva|imaculada|assun|v[ée]spera|black|cyber|p[áa]scoa|festa)/i,
      'a',
    ],
    [/^m[áa]rtires/i, 'os'],
  ],
  es: [
    [/^(d[íi]a|domingo|lunes|feriado|aniversario|jueves|viernes|s[áa]bado|descubrimiento|mi[ée]rcoles|black|cyber|buen|sagrado)/i, 'el'],
    [/^(proclama|inmaculada|asunci)/i, 'la'],
  ],
}

// { of: "do Dia das Mães", the: "o Dia das Mães" }; sem artigo: "de Natal", "Natal"
export function withArticle(name, lang) {
  const article = (articles[lang] ?? []).find(([pattern]) => pattern.test(name))?.[1]
  if (!article) return { of: `de ${name}`, the: name }
  if (lang === 'pt') return { of: `d${article} ${name}`, the: `${article} ${name}` }
  return { of: article === 'el' ? `del ${name}` : `de ${article} ${name}`, the: `${article} ${name}` }
}
