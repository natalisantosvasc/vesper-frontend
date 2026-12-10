// Mensagens prontas para avisar clientes, funcionários e fornecedores.
import { parseDate } from './dates.js'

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

// Textos: [tipo de data][idioma][público](dados) => mensagem
const templates = {
  birthday: {
    pt: {
      aniversariante: (d) =>
        `Feliz aniversário, ${d.person}! 🎂\n\nToda a equipe de ${d.name} deseja um dia lindo e um ano cheio de conquistas.\n\nObrigado por fazer parte do nosso time!`,
      equipe: (d) =>
        `Oi, equipe! 🎉\n\n${d.date} é aniversário de ${d.person}!\n\nVamos preparar uma surpresa? Quem quiser participar, me chama.`,
    },
    en: {
      aniversariante: (d) =>
        `Happy birthday, ${d.person}! 🎂\n\nEveryone at ${d.name} wishes you a wonderful day and a year full of achievements.\n\nThank you for being part of our team!`,
      equipe: (d) =>
        `Hi, team! 🎉\n\n${d.date} is ${d.person}'s birthday!\n\nShall we prepare a surprise? Let me know if you want to join.`,
    },
    es: {
      aniversariante: (d) =>
        `¡Feliz cumpleaños, ${d.person}! 🎂\n\nTodo el equipo de ${d.name} te desea un día hermoso y un año lleno de logros.\n\n¡Gracias por ser parte de nuestro equipo!`,
      equipe: (d) =>
        `¡Hola, equipo! 🎉\n\n¡El ${d.date} es el cumpleaños de ${d.person}!\n\n¿Preparamos una sorpresa? Quien quiera participar, me avisa.`,
    },
  },
  holiday: {
    pt: {
      clientes: (d) =>
        `Olá! 😊\n\nAvisamos que ${d.name} não vai abrir no dia ${d.date}, por causa do feriado de ${d.holiday}.\n\nNos outros dias, atendemos normalmente das ${d.opens} às ${d.closes}.\n\nObrigado pela preferência!`,
      funcionarios: (d) =>
        `Oi, equipe! 👋\n\nLembrete: ${d.date} é ${d.holiday} e ${d.name} não vai abrir.\n\nSe a escala mudar, eu aviso por aqui. Bom descanso!`,
      fornecedores: (d) =>
        `Olá!\n\nInformamos que ${d.name} não vai funcionar no dia ${d.date} (${d.holiday}).\n\nPor favor, ajustem entregas e cobranças para outro dia. Nosso horário normal é das ${d.opens} às ${d.closes}.\n\nObrigado!`,
    },
    en: {
      clientes: (d) =>
        `Hello! 😊\n\nPlease note that ${d.name} will be closed on ${d.date} for ${d.holiday}.\n\nOn other days we are open as usual from ${d.opens} to ${d.closes}.\n\nThank you!`,
      funcionarios: (d) =>
        `Hi, team! 👋\n\nReminder: ${d.date} is ${d.holiday} and ${d.name} will be closed.\n\nIf the schedule changes, I'll let you know here. Enjoy your day off!`,
      fornecedores: (d) =>
        `Hello,\n\nPlease note that ${d.name} will be closed on ${d.date} (${d.holiday}).\n\nPlease reschedule deliveries and invoices to another day. Our regular hours are ${d.opens} to ${d.closes}.\n\nThank you!`,
    },
    es: {
      clientes: (d) =>
        `¡Hola! 😊\n\nLes informamos que ${d.name} no abrirá el ${d.date} por el feriado de ${d.holiday}.\n\nLos demás días atendemos normalmente de ${d.opens} a ${d.closes}.\n\n¡Gracias por su preferencia!`,
      funcionarios: (d) =>
        `¡Hola, equipo! 👋\n\nRecordatorio: el ${d.date} es ${d.holiday} y ${d.name} no abrirá.\n\nSi cambia el turno, aviso por aquí. ¡Buen descanso!`,
      fornecedores: (d) =>
        `¡Hola!\n\nLes informamos que ${d.name} no funcionará el ${d.date} (${d.holiday}).\n\nPor favor, ajusten entregas y cobros para otro día. Nuestro horario normal es de ${d.opens} a ${d.closes}.\n\n¡Gracias!`,
    },
  },
  commercial: {
    pt: {
      clientes: (d) =>
        `Olá! ✨\n\n${d.holiday} está chegando (${d.date}) e ${d.name} preparou tudo para você.\n\nEstamos abertos das ${d.opens} às ${d.closes}. Te esperamos!`,
      funcionarios: (d) =>
        `Oi, equipe! 👋\n\n${d.holiday} é ${d.date}. Vamos reforçar estoque e atendimento nos dias anteriores.\n\nQualquer dúvida, me chamem!`,
      fornecedores: (d) =>
        `Olá!\n\nPor causa de ${d.holiday} (${d.date}), ${d.name} vai precisar reforçar os pedidos.\n\nPodemos conversar sobre quantidades e prazos de entrega?\n\nObrigado!`,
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
        `¡Hola! ✨\n\n${d.holiday} se acerca (${d.date}) y ${d.name} preparó todo para usted.\n\nEstamos abiertos de ${d.opens} a ${d.closes}. ¡Lo esperamos!`,
      funcionarios: (d) =>
        `¡Hola, equipo! 👋\n\n${d.holiday} es el ${d.date}. Vamos a reforzar stock y atención en los días anteriores.\n\n¡Cualquier duda, me avisan!`,
      fornecedores: (d) =>
        `¡Hola!\n\nPor ${d.holiday} (${d.date}), ${d.name} necesitará reforzar los pedidos.\n\n¿Podemos hablar de cantidades y plazos de entrega?\n\n¡Gracias!`,
    },
  },
}

export function buildMessage({ holiday, business, audience, lang }) {
  const { locale } = languages.find((item) => item.value === lang)
  const kind = templates[holiday.kind] ? holiday.kind : 'holiday'
  const data = {
    name: business.name.trim() || fallbackName[lang],
    // em inglês usamos o nome em inglês; nos outros, o nome local
    holiday: lang === 'en' ? holiday.name : holiday.localName,
    date: parseDate(holiday.date).toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
    person: holiday.person,
    opens: business.opensAt,
    closes: business.closesAt,
  }
  return templates[kind][lang][audience](data)
}

export function whatsappLink(text) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}
