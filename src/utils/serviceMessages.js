// Mensagens para quem atende sem ter uma loja aberta (festas e startups):
// falam em "atender" no lugar de "abrir". O que não está aqui usa o texto geral de messages.js.

// Frases que mudam conforme o tipo de negócio.
const phrases = {
  eventos: {
    pt: {
      closed: 'Se quiser marcar uma festa ou tirar dúvidas, pode mandar mensagem que respondemos assim que voltarmos.',
      open: 'Quer marcar uma festa para esse dia? Fale com a gente para ver se a data está livre!',
      teamClosed: 'Não marquem festas durante a folga. Se algo mudar, eu aviso por aqui. Bom descanso!',
      teamOpen: 'Vou confirmar por aqui quem vai em cada festa. Confiram os materiais na véspera!',
      teamCommercial: 'Vamos separar os materiais com antecedência e confirmar quem está livre para as festas.',
    },
    en: {
      closed: "If you'd like to book a party or ask a question, send us a message and we'll reply as soon as we're back.",
      open: 'Would you like to book a party for that day? Message us to check if the date is free!',
      teamClosed: "Please don't book any parties during the break. If anything changes, I'll let you know here. Enjoy your time off!",
      teamOpen: "I'll confirm here who is going to each party. Please check the supplies the day before!",
      teamCommercial: "Let's get the supplies ready early and confirm who is available for the parties.",
    },
    es: {
      closed: 'Si quiere reservar una fiesta o tiene dudas, puede escribirnos y respondemos en cuanto volvamos.',
      open: '¿Quiere reservar una fiesta para ese día? ¡Escríbanos para ver si la fecha está libre!',
      teamClosed: 'No reserven fiestas durante el descanso. Si algo cambia, aviso por aquí. ¡Buen descanso!',
      teamOpen: 'Confirmo por aquí quién va a cada fiesta. ¡Revisen los materiales el día anterior!',
      teamCommercial: 'Vamos a preparar los materiales con tiempo y confirmar quién está libre para las fiestas.',
    },
  },
  tecnologia: {
    pt: {
      closed: 'Se precisar de alguma entrega antes disso, fale com a gente com antecedência.',
      open: 'Se precisar de suporte, é só chamar nesse horário.',
      teamClosed: 'Se tiver alguma entrega durante a folga, me avisem para combinarmos outro prazo. Bom descanso!',
      teamOpen: 'Vou confirmar por aqui quem fica no plantão. Qualquer dúvida, me chamem!',
      teamCommercial: 'Vamos planejar as entregas com antecedência e evitar mudanças grandes na véspera.',
    },
    en: {
      closed: 'If you need anything delivered before then, please let us know in advance.',
      open: 'If you need support, you can reach us during these hours.',
      teamClosed: "If you have anything due during the break, let me know so we can agree on a new deadline. Enjoy your time off!",
      teamOpen: "I'll confirm here who will be on call. Any questions, let me know!",
      teamCommercial: "Let's plan our deliveries early and avoid big changes the day before.",
    },
    es: {
      closed: 'Si necesita alguna entrega antes de esa fecha, avísenos con anticipación.',
      open: 'Si necesita soporte, puede contactarnos en ese horario.',
      teamClosed: 'Si tienen alguna entrega durante el descanso, avísenme para acordar otro plazo. ¡Buen descanso!',
      teamOpen: 'Confirmo por aquí quién queda de guardia. ¡Cualquier duda, me avisan!',
      teamCommercial: 'Vamos a planificar las entregas con tiempo y evitar cambios grandes el día anterior.',
    },
  },
}

// Textos: [idioma][situação][público](dados, frases do tipo) => mensagem
const texts = {
  pt: {
    closed: {
      clientes: (d, p) =>
        `Olá! 😊\n\nAvisamos que ${d.name} não vai atender ${d.onDate} (${d.holidayNote}).\n\n${p.closed}\n\nObrigado pela confiança!`,
      funcionarios: (d, p) =>
        `Oi, equipe! 👋\n\nLembrete: ${d.date} é ${d.holiday} e ${d.name} não vai atender.\n\n${p.teamClosed}`,
    },
    bridge: {
      clientes: (d, p) =>
        `Olá! 😊\n\nAvisamos que ${d.name} não vai atender ${d.bothDays}, para emendar o feriado.\n\n${p.closed}\n\nObrigado pela confiança!`,
      funcionarios: (d, p) =>
        `Oi, equipe! 👋\n\nBoa notícia: vamos emendar ${d.theDay}, e ${d.name} não vai atender ${d.bothDays}.\n\n${p.teamClosed}`,
    },
    open: {
      clientes: (d, p) =>
        `Olá! 😊\n\nN${d.theDay} (${d.date}), ${d.name} vai atender ${d.openWay}, das ${d.opens} às ${d.closes}.\n\n${p.open}`,
      funcionarios: (d, p) =>
        `Oi, equipe! 👋\n\nLembrete: ${d.date} é ${d.holiday} e ${d.name} vai atender, das ${d.opens} às ${d.closes}.\n\n${p.teamOpen}`,
    },
    commercial: {
      funcionarios: (d, p) =>
        `Oi, equipe! 👋\n\n${d.holidayStart} é ${d.date}. ${p.teamCommercial}\n\nQualquer dúvida, me chamem!`,
    },
  },
  en: {
    closed: {
      clientes: (d, p) =>
        `Hello! 😊\n\nPlease note that ${d.name} will not be available on ${d.date} (${d.holidayNote}).\n\n${p.closed}\n\nThank you!`,
      funcionarios: (d, p) =>
        `Hi, team! 👋\n\nReminder: ${d.date} is ${d.holiday} and ${d.name} will be off.\n\n${p.teamClosed}`,
    },
    bridge: {
      clientes: (d, p) =>
        `Hello! 😊\n\nPlease note that ${d.name} will not be available ${d.bothDays}, for a long weekend.\n\n${p.closed}\n\nThank you!`,
      funcionarios: (d, p) =>
        `Hi, team! 👋\n\nGood news: we're making ${d.holiday} a long weekend, and ${d.name} will be off ${d.bothDays}.\n\n${p.teamClosed}`,
    },
    open: {
      clientes: (d, p) =>
        `Hello! 😊\n\nOn ${d.holiday} (${d.date}), ${d.name} will be available ${d.openWay}, from ${d.opens} to ${d.closes}.\n\n${p.open}`,
      funcionarios: (d, p) =>
        `Hi, team! 👋\n\nReminder: ${d.date} is ${d.holiday} and ${d.name} will be working, from ${d.opens} to ${d.closes}.\n\n${p.teamOpen}`,
    },
    commercial: {
      funcionarios: (d, p) =>
        `Hi, team! 👋\n\n${d.holiday} is on ${d.date}. ${p.teamCommercial}\n\nAny questions, let me know!`,
    },
  },
  es: {
    closed: {
      clientes: (d, p) =>
        `¡Hola! 😊\n\nLes informamos que ${d.name} no atenderá el ${d.date} (${d.holidayNote}).\n\n${p.closed}\n\n¡Gracias por su confianza!`,
      funcionarios: (d, p) =>
        `¡Hola, equipo! 👋\n\nRecordatorio: el ${d.date} es ${d.holiday} y ${d.name} no atenderá.\n\n${p.teamClosed}`,
    },
    bridge: {
      clientes: (d, p) =>
        `¡Hola! 😊\n\nLes informamos que ${d.name} no atenderá ${d.bothDays}, para hacer puente.\n\n${p.closed}\n\n¡Gracias por su confianza!`,
      funcionarios: (d, p) =>
        `¡Hola, equipo! 👋\n\nBuena noticia: hacemos puente por ${d.theHoliday}, y ${d.name} no atenderá ${d.bothDays}.\n\n${p.teamClosed}`,
    },
    open: {
      clientes: (d, p) =>
        `¡Hola! 😊\n\nEn ${d.theDay} (${d.date}), ${d.name} atenderá ${d.openWay}, de ${d.opens} a ${d.closes}.\n\n${p.open}`,
      funcionarios: (d, p) =>
        `¡Hola, equipo! 👋\n\nRecordatorio: el ${d.date} es ${d.holiday} y ${d.name} atenderá, de ${d.opens} a ${d.closes}.\n\n${p.teamOpen}`,
    },
    commercial: {
      funcionarios: (d, p) =>
        `¡Hola, equipo! 👋\n\n${d.holidayStart} es el ${d.date}. ${p.teamCommercial}\n\n¡Cualquier duda, me avisan!`,
    },
  },
}

// Data comercial em que o negócio atende: aqui o texto todo muda de um tipo para o outro.
const commercialTexts = {
  eventos: {
    pt: {
      clientes: (d) =>
        `Olá! ✨\n\n${d.holidayStart} está chegando (${d.date}) e ${d.name} já está com a agenda aberta.\n\nQuer garantir a sua data? Mande o dia, o horário e o local da festa que respondemos com as opções.`,
    },
    en: {
      clientes: (d) =>
        `Hello! ✨\n\n${d.holiday} is coming (${d.date}) and ${d.name} is now taking bookings.\n\nWould you like to save your date? Send us the day, time and place of the party and we'll reply with the options.`,
    },
    es: {
      clientes: (d) =>
        `¡Hola! ✨\n\n${d.holidayStart} se acerca (${d.date}) y ${d.name} ya tiene la agenda abierta.\n\n¿Quiere asegurar su fecha? Envíenos el día, la hora y el lugar de la fiesta y le respondemos con las opciones.`,
    },
  },
  tecnologia: {
    pt: {
      clientes: (d) =>
        `Olá! ✨\n\n${d.holidayStart} está chegando (${d.date}) e ${d.name} vai atender das ${d.opens} às ${d.closes} nesse dia.\n\nSe a data for importante para o seu negócio, vamos combinar antes o que precisa estar pronto?`,
      fornecedores: (d) =>
        `Olá!\n\nPor causa ${d.ofHoliday} (${d.date}), ${d.name} vai ter mais demanda.\n\nPodemos combinar prazos e atendimento para esses dias?\n\nObrigado!`,
    },
    en: {
      clientes: (d) =>
        `Hello! ✨\n\n${d.holiday} is coming (${d.date}) and ${d.name} will be available from ${d.opens} to ${d.closes} that day.\n\nIf the date matters to your business, shall we agree now on what needs to be ready?`,
      fornecedores: (d) =>
        `Hello,\n\nBecause of ${d.holiday} (${d.date}), ${d.name} will have higher demand.\n\nCan we agree on deadlines and support for those days?\n\nThank you!`,
    },
    es: {
      clientes: (d) =>
        `¡Hola! ✨\n\n${d.holidayStart} se acerca (${d.date}) y ${d.name} atenderá de ${d.opens} a ${d.closes} ese día.\n\nSi la fecha es importante para su negocio, ¿acordamos antes lo que debe estar listo?`,
      fornecedores: (d) =>
        `¡Hola!\n\nPor ${d.theHoliday} (${d.date}), ${d.name} tendrá más demanda.\n\n¿Podemos acordar plazos y atención para esos días?\n\n¡Gracias!`,
    },
  },
}

// Negócios que falam em "atender" no lugar de "abrir".
export function isServiceType(type) {
  return type in phrases
}

// Texto próprio do tipo de negócio, ou null para usar o texto geral.
export function buildServiceMessage({ type, kind, status, lang, audience, data }) {
  if (!isServiceType(type) || kind === 'birthday') return null
  const isCommercial = kind === 'commercial' && status === 'open'
  const build =
    (isCommercial && commercialTexts[type][lang][audience]) ||
    texts[lang][isCommercial ? 'commercial' : status][audience]
  return build ? build(data, phrases[type][lang]) : null
}
