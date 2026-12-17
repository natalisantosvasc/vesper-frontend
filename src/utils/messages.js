// Mensagens prontas para avisar clientes, funcionários e fornecedores.
import { getBridge, getBridgeDate, parseDate } from './dates.js'
import { getHolidayName, withArticle } from './holidayNames.js'
import { describeWeek, getUsualHours } from './hours.js'
import { buildServiceMessage, isServiceType } from './serviceMessages.js'

const allAudiences = {
  clientes: 'Clientes',
  funcionarios: 'Funcionários',
  fornecedores: 'Fornecedores',
  aniversariante: 'Aniversariante',
  equipe: 'Equipe',
}

// Para quem dá para mandar mensagem em cada tipo de data.
export function getAudiences(kind) {
  const keys =
    kind === 'birthday' ? ['aniversariante', 'equipe'] : ['clientes', 'funcionarios', 'fornecedores']
  return keys.map((value) => ({ value, label: allAudiences[value] }))
}

export const languages = [
  { value: 'pt', label: 'PT', locale: 'pt-BR' },
  { value: 'en', label: 'EN', locale: 'en-US' },
  { value: 'es', label: 'ES', locale: 'es-ES' },
]

const fallbackName = { pt: 'nossa empresa', en: 'our business', es: 'nuestra empresa' }

// Se a empresa abre ou não no dia (feriado e data comercial) e se o
// aniversariante trabalha ou não. Cada escolha muda o texto da mensagem.
const statusOptions = {
  holiday: [
    { value: 'closed', label: 'Não vamos abrir' },
    { value: 'open', label: 'Vamos abrir' },
  ],
  commercial: [
    { value: 'open', label: 'Vamos abrir' },
    { value: 'closed', label: 'Não vamos abrir' },
  ],
  birthday: [
    { value: 'working', label: 'Vai trabalhar' },
    { value: 'off', label: 'Não vai trabalhar' },
  ],
}

const bridgeOption = { value: 'bridge', label: 'Vamos emendar' }

// festas e startups não "abrem": elas atendem
const serviceLabels = { open: 'Vamos atender', closed: 'Não vamos atender' }

// Opções de cada data. Feriado na terça ou na quinta ganha "Vamos emendar".
export function getStatusOptions(holiday, business) {
  let options = statusOptions[holiday.kind] ?? statusOptions.holiday
  if (isServiceType(business?.type)) {
    options = options.map((item) => ({ ...item, label: serviceLabels[item.value] ?? item.label }))
  }
  return getBridge(holiday) ? [...options, bridgeOption] : options
}

// Qual opção já vem marcada: em feriado, segue o "Meu negócio"
// ("Nos feriados, o negócio costuma abrir/fechar"). Data comercial em dia que o
// negócio não abre (ex.: domingo) já vem como fechado; nas outras, a mais comum.
export function getDefaultStatus(holiday, business) {
  // ponto facultativo em que quase todo mundo trabalha
  if (holiday.isWorkday) return 'open'
  if (holiday.kind === 'holiday') return business.opensOnHolidays ? 'open' : 'closed'
  if (holiday.kind === 'commercial' && !getUsualHours(holiday.date, business)) return 'closed'
  return getStatusOptions(holiday)[0].value
}

// Idioma da mensagem conforme o país do negócio.
const spanishCountries = ['AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ', 'GT', 'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE']
const portugueseCountries = ['BR', 'PT', 'AO', 'MZ', 'CV', 'GW', 'ST']

export function languageForCountry(countryCode) {
  if (portugueseCountries.includes(countryCode)) return 'pt'
  if (spanishCountries.includes(countryCode)) return 'es'
  return 'en'
}

// "na quinta-feira, 24 de dezembro" / "no sábado, 26 de dezembro" / "on ..." / "el ..."
function onDay(dateKey, lang, locale) {
  const date = parseDate(dateKey)
  const text = date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })
  if (lang === 'en') return `on ${text}`
  if (lang === 'es') return `el ${text}`
  const weekday = date.getDay()
  return `${weekday === 0 || weekday === 6 ? 'no' : 'na'} ${text}`
}

// Empresa fechada no dia: o mesmo aviso serve para feriado e data comercial.
const closed = {
  pt: {
    clientes: (d) =>
      `Olá! 😊\n\nAvisamos que ${d.name} não vai abrir ${d.onDate} (${d.holidayNote}).\n\nNos outros dias, atendemos normalmente ${d.week}.\n\nObrigado pela preferência!`,
    funcionarios: (d) =>
      `Oi, equipe! 👋\n\nLembrete: ${d.date} é ${d.holiday} e ${d.name} não vai abrir.\n\nSe a escala mudar, eu aviso por aqui. Bom descanso!`,
    fornecedores: (d) =>
      `Olá!\n\nInformamos que ${d.name} não vai funcionar ${d.onDate} (${d.holidayNote}).\n\nPor favor, ajustem entregas e cobranças para outro dia. Nosso horário normal é ${d.week}.\n\nObrigado!`,
    // prestadores de serviço e parcerias (página Parceiros, só em português)
    empresas: (d) =>
      `Olá!\n\nInformamos que ${d.name} não vai funcionar ${d.onDate} (${d.holidayNote}).\n\nSe tivermos algo marcado para esse dia, podemos combinar outra data. Nosso horário normal é ${d.week}.\n\nObrigado!`,
  },
  en: {
    clientes: (d) =>
      `Hello! 😊\n\nPlease note that ${d.name} will be closed on ${d.date} (${d.holidayNote}).\n\nOn other days we are open as usual: ${d.week}.\n\nThank you!`,
    funcionarios: (d) =>
      `Hi, team! 👋\n\nReminder: ${d.date} is ${d.holiday} and ${d.name} will be closed.\n\nIf the schedule changes, I'll let you know here. Enjoy your day off!`,
    fornecedores: (d) =>
      `Hello,\n\nPlease note that ${d.name} will be closed on ${d.date} (${d.holidayNote}).\n\nPlease reschedule deliveries and invoices to another day. Our regular hours are ${d.week}.\n\nThank you!`,
  },
  es: {
    clientes: (d) =>
      `¡Hola! 😊\n\nLes informamos que ${d.name} no abrirá el ${d.date} (${d.holidayNote}).\n\nLos demás días atendemos normalmente ${d.week}.\n\n¡Gracias por su preferencia!`,
    funcionarios: (d) =>
      `¡Hola, equipo! 👋\n\nRecordatorio: el ${d.date} es ${d.holiday} y ${d.name} no abrirá.\n\nSi cambia el turno, aviso por aquí. ¡Buen descanso!`,
    fornecedores: (d) =>
      `¡Hola!\n\nLes informamos que ${d.name} no funcionará el ${d.date} (${d.holidayNote}).\n\nPor favor, ajusten entregas y cobros para otro día. Nuestro horario normal es ${d.week}.\n\n¡Gracias!`,
  },
}

// Textos: [tipo de data][situação][idioma][público](dados) => mensagem
const templates = {
  birthday: {
    working: {
      pt: {
        aniversariante: (d) =>
          `Feliz aniversário, ${d.person}! 🎂\n\nToda a equipe de ${d.name} deseja um dia lindo e um ano cheio de conquistas.\n\nA gente se vê hoje para comemorar juntos. Obrigado por fazer parte do nosso time!`,
        equipe: (d) =>
          `Oi, equipe! 🎉\n\n${d.dateStart} é aniversário de ${d.person}, e vamos estar juntos no trabalho!\n\nVamos preparar uma surpresa? Quem quiser participar, me chama.`,
      },
      en: {
        aniversariante: (d) =>
          `Happy birthday, ${d.person}! 🎂\n\nEveryone at ${d.name} wishes you a wonderful day and a year full of achievements.\n\nSee you today so we can celebrate together. Thank you for being part of our team!`,
        equipe: (d) =>
          `Hi, team! 🎉\n\n${d.date} is ${d.person}'s birthday, and we'll be working together that day!\n\nShall we prepare a surprise? Let me know if you want to join.`,
      },
      es: {
        aniversariante: (d) =>
          `¡Feliz cumpleaños, ${d.person}! 🎂\n\nTodo el equipo de ${d.name} te desea un día hermoso y un año lleno de logros.\n\nNos vemos hoy para celebrar juntos. ¡Gracias por ser parte de nuestro equipo!`,
        equipe: (d) =>
          `¡Hola, equipo! 🎉\n\n¡El ${d.date} es el cumpleaños de ${d.person} y vamos a estar juntos en el trabajo!\n\n¿Preparamos una sorpresa? Quien quiera participar, me avisa.`,
      },
    },
    off: {
      pt: {
        aniversariante: (d) =>
          `Feliz aniversário, ${d.person}! 🎂\n\nToda a equipe de ${d.name} deseja um dia lindo e um ano cheio de conquistas.\n\nAproveite a sua folga para descansar e comemorar. Obrigado por fazer parte do nosso time!`,
        equipe: (d) =>
          `Oi, equipe! 🎉\n\n${d.dateStart} é aniversário de ${d.person}, que vai estar de folga nesse dia.\n\nQue tal mandar uma mensagem de parabéns? E, se alguém quiser, a gente comemora quando voltar.`,
      },
      en: {
        aniversariante: (d) =>
          `Happy birthday, ${d.person}! 🎂\n\nEveryone at ${d.name} wishes you a wonderful day and a year full of achievements.\n\nEnjoy your day off to rest and celebrate. Thank you for being part of our team!`,
        equipe: (d) =>
          `Hi, team! 🎉\n\n${d.date} is ${d.person}'s birthday, and it's a day off for them.\n\nHow about sending a birthday message? We can also celebrate together when they're back.`,
      },
      es: {
        aniversariante: (d) =>
          `¡Feliz cumpleaños, ${d.person}! 🎂\n\nTodo el equipo de ${d.name} te desea un día hermoso y un año lleno de logros.\n\nAprovecha tu día libre para descansar y celebrar. ¡Gracias por ser parte de nuestro equipo!`,
        equipe: (d) =>
          `¡Hola, equipo! 🎉\n\nEl ${d.date} es el cumpleaños de ${d.person}, que tendrá el día libre.\n\n¿Qué tal enviarle un mensaje de felicitación? También podemos celebrar cuando vuelva.`,
      },
    },
  },
  holiday: {
    closed,
    // emenda: fechado no feriado e no dia "ponte"
    bridge: {
      pt: {
        clientes: (d) =>
          `Olá! 😊\n\nAvisamos que ${d.name} não vai abrir ${d.bothDays}, para emendar o feriado.\n\nDepois voltamos a atender normalmente, ${d.week}.\n\nObrigado pela preferência!`,
        funcionarios: (d) =>
          `Oi, equipe! 👋\n\nBoa notícia: vamos emendar ${d.theDay}! ${d.name} não vai abrir ${d.bothDays}.\n\nSe a escala mudar, eu aviso por aqui. Bom descanso!`,
        fornecedores: (d) =>
          `Olá!\n\nInformamos que ${d.name} não vai funcionar ${d.bothDays}.\n\nPor favor, ajustem entregas e cobranças para outro dia. Nosso horário normal é ${d.week}.\n\nObrigado!`,
        empresas: (d) =>
          `Olá!\n\nInformamos que ${d.name} não vai funcionar ${d.bothDays}.\n\nSe tivermos algo marcado para esses dias, podemos combinar outra data. Nosso horário normal é ${d.week}.\n\nObrigado!`,
      },
      en: {
        clientes: (d) =>
          `Hello! 😊\n\nPlease note that ${d.name} will be closed ${d.bothDays}, for a long weekend.\n\nAfterwards we'll be open as usual: ${d.week}.\n\nThank you!`,
        funcionarios: (d) =>
          `Hi, team! 👋\n\nGood news: we're making ${d.holiday} a long weekend! ${d.name} will be closed ${d.bothDays}.\n\nIf the schedule changes, I'll let you know here. Enjoy your days off!`,
        fornecedores: (d) =>
          `Hello,\n\nPlease note that ${d.name} will be closed ${d.bothDays}.\n\nPlease reschedule deliveries and invoices to another day. Our regular hours are ${d.week}.\n\nThank you!`,
      },
      es: {
        clientes: (d) =>
          `¡Hola! 😊\n\nLes informamos que ${d.name} no abrirá ${d.bothDays}, para hacer puente.\n\nDespués volvemos a atender normalmente, ${d.week}.\n\n¡Gracias por su preferencia!`,
        funcionarios: (d) =>
          `¡Hola, equipo! 👋\n\nBuena noticia: ¡hacemos puente por ${d.theHoliday}! ${d.name} no abrirá ${d.bothDays}.\n\nSi cambia el turno, aviso por aquí. ¡Buen descanso!`,
        fornecedores: (d) =>
          `¡Hola!\n\nLes informamos que ${d.name} no funcionará ${d.bothDays}.\n\nPor favor, ajusten entregas y cobros para otro día. Nuestro horario normal es ${d.week}.\n\n¡Gracias!`,
      },
    },
    open: {
      pt: {
        clientes: (d) =>
          `Olá! 😊\n\nN${d.theDay} (${d.date}), ${d.name} vai abrir ${d.openWay}, das ${d.opens} às ${d.closes}.\n\nTe esperamos!`,
        funcionarios: (d) =>
          `Oi, equipe! 👋\n\nLembrete: ${d.date} é ${d.holiday} e ${d.name} vai abrir, das ${d.opens} às ${d.closes}.\n\nVou confirmar a escala de quem trabalha nesse dia por aqui. Qualquer dúvida, me chamem!`,
        fornecedores: (d) =>
          `Olá!\n\nInformamos que ${d.name} vai funcionar ${d.openWay} n${d.theDay} (${d.date}), das ${d.opens} às ${d.closes}.\n\nEntregas podem ser feitas nesse horário.\n\nObrigado!`,
        empresas: (d) =>
          `Olá!\n\nInformamos que ${d.name} vai funcionar ${d.openWay} n${d.theDay} (${d.date}), das ${d.opens} às ${d.closes}.\n\nSe precisarem falar com a gente, é só chamar nesse horário.\n\nObrigado!`,
      },
      en: {
        clientes: (d) =>
          `Hello! 😊\n\nOn ${d.holiday} (${d.date}), ${d.name} will be open ${d.openWay}, from ${d.opens} to ${d.closes}.\n\nSee you there!`,
        funcionarios: (d) =>
          `Hi, team! 👋\n\nReminder: ${d.date} is ${d.holiday} and ${d.name} will be open, from ${d.opens} to ${d.closes}.\n\nI'll confirm here who is working that day. Any questions, let me know!`,
        fornecedores: (d) =>
          `Hello,\n\nPlease note that ${d.name} will be open ${d.openWay} on ${d.holiday} (${d.date}), from ${d.opens} to ${d.closes}.\n\nDeliveries can be made during these hours.\n\nThank you!`,
      },
      es: {
        clientes: (d) =>
          `¡Hola! 😊\n\nEn ${d.theDay} (${d.date}), ${d.name} abrirá ${d.openWay}, de ${d.opens} a ${d.closes}.\n\n¡Lo esperamos!`,
        funcionarios: (d) =>
          `¡Hola, equipo! 👋\n\nRecordatorio: el ${d.date} es ${d.holiday} y ${d.name} abrirá, de ${d.opens} a ${d.closes}.\n\nConfirmo por aquí quién trabaja ese día. ¡Cualquier duda, me avisan!`,
        fornecedores: (d) =>
          `¡Hola!\n\nLes informamos que ${d.name} funcionará ${d.openWay} en ${d.theDay} (${d.date}), de ${d.opens} a ${d.closes}.\n\nLas entregas se pueden hacer en ese horario.\n\n¡Gracias!`,
      },
    },
  },
  commercial: {
    closed,
    open: {
        pt: {
          clientes: (d) =>
            `Olá! ✨\n\n${d.holidayStart} está chegando (${d.date}) e ${d.name} preparou tudo para você.\n\nEstamos abertos das ${d.opens} às ${d.closes}. Te esperamos!`,
          funcionarios: (d) =>
            `Oi, equipe! 👋\n\n${d.holidayStart} é ${d.date}. Vamos reforçar estoque e atendimento nos dias anteriores.\n\nQualquer dúvida, me chamem!`,
          fornecedores: (d) =>
            `Olá!\n\nPor causa ${d.ofHoliday} (${d.date}), ${d.name} vai precisar reforçar os pedidos.\n\nPodemos conversar sobre quantidades e prazos de entrega?\n\nObrigado!`,
        },
        en: {
          clientes: (d) =>
            `Hello! ✨\n\n${d.holiday} is coming (${d.date}) and ${d.name} has everything ready for you.\n\nWe are open from ${d.opens} to ${d.closes}. See you soon!`,
          funcionarios: (d) =>
            `Hi, team! 👋\n\n${d.holiday} is on ${d.date}. Let's reinforce stock and service in the days before.\n\nAny questions, let me know!`,
          fornecedores: (d) =>
            `Hello,\n\nBecause of ${d.holiday} (${d.date}), ${d.name} will need larger orders.\n\nCan we talk about quantities and delivery times?\n\nThank you!`,
        },
        es: {
          clientes: (d) =>
            `¡Hola! ✨\n\n${d.holidayStart} se acerca (${d.date}) y ${d.name} preparó todo para usted.\n\nEstamos abiertos de ${d.opens} a ${d.closes}. ¡Lo esperamos!`,
          funcionarios: (d) =>
            `¡Hola, equipo! 👋\n\n${d.holidayStart} es el ${d.date}. Vamos a reforzar stock y atención en los días anteriores.\n\n¡Cualquier duda, me avisan!`,
          fornecedores: (d) =>
            `¡Hola!\n\nPor ${d.theHoliday} (${d.date}), ${d.name} necesitará reforzar los pedidos.\n\n¿Podemos hablar de cantidades y plazos de entrega?\n\n¡Gracias!`,
        },
    },
  },
}

const openWay = {
  pt: { usual: 'normalmente', special: 'em horário especial' },
  en: { usual: 'as usual', special: 'with special hours' },
  es: { usual: 'normalmente', special: 'en horario especial' },
}

const joinWord = { pt: 'nem', en: 'and', es: 'ni' }

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function holidayName(holiday, lang) {
  return getHolidayName(holiday, lang, spanishCountries.includes(holiday.countryCode))
}

// "the local holiday" -> "(local holiday)"
function nameInParentheses(holiday, lang) {
  const name = holidayName(holiday, lang)
  return lang === 'en' ? name.replace(/^the /, '') : name
}

// "o feriado da Independência", "o ponto facultativo do Dia do Servidor Público"
function describeDay(holiday, name, lang) {
  const { of } = withArticle(name, lang)
  const isOptional = holiday.scope === 'optional'
  if (name === 'feriado municipal') return lang === 'es' ? `el ${name}` : `o ${name}`
  if (lang === 'es') return isOptional ? `el día ${of}`.replace('día del Día', 'Día') : `el feriado ${of}`
  return isOptional ? `o ponto facultativo ${of}` : `o feriado ${of}`
}

// "na segunda-feira, 8 de fevereiro, nem na terça-feira, 9 de fevereiro (Carnaval)"
function bothDays(holiday, bridgeDate, lang, locale) {
  const name = nameInParentheses(holiday, lang)
  const holidayDay = `${onDay(holiday.date, lang, locale)} (${name})`
  const bridgeDay = onDay(bridgeDate, lang, locale)
  const [first, second] =
    bridgeDate < holiday.date ? [bridgeDay, holidayDay] : [holidayDay, bridgeDay]
  return `${first} ${joinWord[lang]} ${second}`
}

// hours: horário daquele dia (quando a empresa abre em horário especial).
export function buildMessage({ holiday, business, audience, lang, status, hours }) {
  const { locale } = languages.find((item) => item.value === lang)
  const kind = templates[holiday.kind] ? holiday.kind : 'holiday'
  const date = parseDate(holiday.date).toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  const bridgeDate = getBridgeDate(holiday)
  // "especial" = diferente do horário normal daquele dia da semana
  const usual = getUsualHours(holiday.date, business)
  const isSpecialHours =
    !usual || hours.opensAt !== usual.opensAt || hours.closesAt !== usual.closesAt
  const name = holidayName(holiday, lang)
  const { of: ofHoliday, the: theHoliday } = withArticle(name, lang)
  const data = {
    name: business.name.trim() || fallbackName[lang],
    // nome da data no idioma da mensagem, sozinho e dentro das frases
    holiday: name,
    holidayNote: nameInParentheses(holiday, lang),
    ofHoliday,
    theHoliday,
    holidayStart: capitalize(theHoliday),
    theDay: describeDay(holiday, name, lang),
    date,
    // data no começo da frase: com letra maiúscula ("Sexta-feira, 25 de...")
    dateStart: capitalize(date),
    onDate: onDay(holiday.date, lang, locale),
    // emenda: os dois dias em ordem, com o nome do feriado no dia certo
    bothDays: bridgeDate ? bothDays(holiday, bridgeDate, lang, locale) : '',
    person: holiday.person,
    // "normalmente" ou "em horário especial", se o horário do dia mudou
    openWay: openWay[lang][isSpecialHours ? 'special' : 'usual'],
    opens: hours.opensAt,
    closes: hours.closesAt,
    // horário da semana toda ("nos outros dias, atendemos...")
    week: describeWeek(business, lang),
  }
  const byStatus = templates[kind]
  const chosen = byStatus[status] ? status : getStatusOptions(holiday)[0].value
  return (
    buildServiceMessage({ type: business.type, kind, status: chosen, lang, audience, data }) ??
    byStatus[chosen][lang][audience](data)
  )
}

export function whatsappLink(text) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}
