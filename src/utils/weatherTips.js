import { daysUntil, weekdayName } from './dates.js'
import { pickTip } from './business.js'
import { COLD_LIMIT, HOT_LIMIT, RAIN_LIMIT } from './constants.js'

// "hoje", "amanhã" ou o dia da semana ("sábado")
function dayName(dateKey) {
  const days = daysUntil(dateKey)
  if (days === 0) return 'hoje'
  if (days === 1) return 'amanhã'
  return weekdayName(dateKey)
}

// ["hoje", "sexta-feira", "sábado"] -> "hoje, sexta-feira e sábado"
function joinDays(list, total) {
  if (list.length === total) return 'a semana toda'
  const names = list.map((day) => dayName(day.date))
  if (names.length === 1) return names[0]
  return `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// O que fazer em cada tempo, conforme o que o negócio faz.
// Quando a dica muda para quem não recebe clientes no local, ela tem duas versões:
// "local" (recebe clientes) e "away" (só delivery, visitas ou on-line).
const typeTips = {
  rain: {
    restaurante: {
      local: 'o movimento pode cair: ajuste as compras e deixe um tapete na entrada para ninguém escorregar',
      away: 'adiante os preparos e use embalagens que aguentem a umidade',
    },
    padaria: {
      local: 'prepare mais pedidos para retirar e café para viagem',
      away: 'adiante as encomendas e use embalagens que aguentem a umidade',
    },
    mercado: {
      local: 'deixe guarda-chuvas, capas e itens de última hora perto do caixa',
      away: 'separe os pedidos mais cedo e proteja as embalagens da chuva',
    },
    loja: {
      local: 'a rua esvazia com chuva: aposte em vendas pelo WhatsApp e pelas redes',
      away: 'com mais gente em casa, aproveite para mostrar novidades no WhatsApp e nas redes',
    },
    beleza: 'confirme os horários na véspera, porque chuva costuma causar faltas',
    saude: {
      local: 'confirme os atendimentos na véspera e ofereça remarcar sem custo',
      away: 'confirme os atendimentos na véspera e deixe uma folga entre eles',
    },
    farmacia: {
      local: 'deixe guarda-chuvas e lenços perto do caixa e um tapete na entrada',
      away: 'separe os pedidos mais cedo e proteja as embalagens da chuva',
    },
    domicilio: 'confirme as visitas na véspera e proteja ferramentas e materiais',
    eventos: 'se a festa for ao ar livre, combine um lugar coberto com o cliente e proteja tintas e materiais',
    tecnologia: {
      local: 'libere o trabalho remoto para quem mora longe',
      away: 'tenha um plano B se a internet ou a luz cair',
    },
    escritorio: {
      local: 'ofereça atendimento on-line para quem preferir não sair de casa',
      away: 'confirme os horários marcados e tenha um plano B se a internet cair',
    },
    outro: {
      local: 'avise os clientes e deixe um lugar para os guarda-chuvas na entrada',
      away: 'avise os clientes se algum prazo puder mudar',
    },
  },
  hot: {
    restaurante: 'reforce bebidas geladas, sucos e pratos leves',
    padaria: 'destaque sucos, sorvetes e salgados leves, e cuidado com doces que derretem',
    mercado: 'reforce gelo, água e bebidas geladas',
    loja: {
      local: 'destaque roupas leves e acessórios de verão na vitrine',
      away: 'destaque roupas leves e acessórios de verão nas suas publicações',
    },
    beleza: {
      local: 'climatize o espaço e ofereça água a quem chegar',
      away: 'guarde os produtos longe do sol e do calor',
    },
    saude: {
      local: 'deixe água na recepção e lembre os pacientes de se hidratarem',
      away: 'lembre os pacientes de se hidratarem',
    },
    farmacia: 'destaque protetor solar, repelente e soro, e guarde os remédios longe do calor',
    domicilio: 'leve água e deixe o serviço mais pesado para longe do horário mais quente',
    eventos: 'monte tudo na sombra, leve água e guarde as tintas longe do sol',
    tecnologia: {
      local: 'mantenha o escritório fresco e deixe água à vontade para a equipe',
      away: 'deixe o computador e o seu espaço de trabalho ventilados',
    },
    escritorio: {
      local: 'mantenha o ambiente fresco e ofereça água a quem vier',
      away: 'deixe o seu espaço de trabalho ventilado',
    },
    outro: {
      local: 'deixe o espaço ventilado e ofereça água a quem chegar',
      away: 'guarde produtos e materiais longe do sol e do calor',
    },
  },
  cold: {
    restaurante: 'aposte em sopas, caldos e bebidas quentes',
    padaria: 'reforce café, chocolate quente e pães saindo do forno',
    mercado: 'destaque itens para sopa, chás e bebidas quentes',
    loja: {
      local: 'coloque casacos, malhas e acessórios de frio na vitrine',
      away: 'destaque casacos, malhas e acessórios de frio nas suas publicações',
    },
    beleza: {
      local: 'ofereça chá ou café e deixe o espaço aquecido',
      away: 'divulgue cuidados com a pele e o cabelo para os dias frios',
    },
    saude: {
      local: 'reforce na recepção os cuidados contra gripes e resfriados',
      away: 'lembre os pacientes dos cuidados contra gripes e resfriados',
    },
    farmacia: 'reforce vitaminas, pastilhas, hidratantes e itens para gripes e resfriados',
    domicilio: 'marque os serviços externos nos horários mais quentes do dia',
    eventos: 'prefira lugares fechados e brincadeiras que aqueçam as crianças',
    tecnologia: {
      local: 'ofereça café e chá para a equipe',
      away: 'deixe o seu espaço de trabalho aquecido',
    },
    escritorio: {
      local: 'ofereça café e chá a quem vier ao escritório',
      away: 'deixe o seu espaço de trabalho aquecido',
    },
    outro: {
      local: 'ofereça bebidas quentes e deixe o espaço aconchegante',
      away: 'divulgue o que combina com os dias frios',
    },
  },
  calm: {
    restaurante: 'bom momento para testar uma promoção ou um prato novo',
    padaria: {
      local: 'aproveite para caprichar na vitrine e vender na porta',
      away: 'aproveite para divulgar encomendas e novidades',
    },
    mercado: 'bom momento para receber os fornecedores e repor o estoque',
    loja: {
      local: 'aproveite o movimento na rua para ações na calçada',
      away: 'bom momento para adiantar envios e mostrar novidades nas redes',
    },
    beleza: 'bom momento para divulgar os horários livres da semana',
    saude: 'aproveite para encaixar novos atendimentos',
    farmacia: 'bom momento para conferir as validades e repor o estoque',
    domicilio: 'ótimo para adiantar os serviços externos',
    eventos: 'ótimo para festas ao ar livre: aproveite para divulgar as datas livres',
    tecnologia: {
      local: 'bom momento para juntar a equipe e planejar as próximas entregas',
      away: 'bom momento para planejar as próximas entregas',
    },
    escritorio: {
      local: 'bom momento para visitas e reuniões presenciais',
      away: 'bom momento para adiantar prazos e entregas',
    },
    outro: {
      local: 'bom momento para atrair quem passa na rua',
      away: 'bom momento para adiantar prazos e entregas',
    },
  },
}

// Dica extra conforme o jeito de atender ("Como você atende?").
const modeTips = {
  rain: {
    delivery: 'combine prazos maiores para as entregas',
    externa: 'cubra ou recolha as mesas de fora',
    visita: 'avise que as visitas podem atrasar um pouco',
  },
  hot: {
    delivery: 'evite entregas no horário mais quente',
    externa: 'garanta sombra nas mesas de fora',
    visita: 'leve água e protetor solar para as visitas',
  },
  cold: {
    externa: 'ofereça mantas ou leve as mesas para dentro',
  },
  calm: {
    externa: 'aproveite as mesas ao ar livre',
  },
}

// Em alguns negócios a dica de entrega é outra (roupa não precisa chegar quentinha).
const deliveryTips = {
  hot: {
    restaurante: 'use bolsas térmicas nas entregas',
    padaria: 'use bolsas térmicas nas entregas',
    mercado: 'use bolsas térmicas para os itens gelados',
    farmacia: 'use bolsas térmicas para os itens que precisam de refrigeração',
  },
  cold: {
    restaurante: 'embale bem para tudo chegar quentinho',
    padaria: 'embale bem para tudo chegar quentinho',
  },
}

function getModeTip(weather, mode, type) {
  // quem já trabalha fora recebe isso na dica do tipo
  if (mode === 'visita' && ['domicilio', 'eventos'].includes(type)) return null
  const deliveryTip = mode === 'delivery' ? deliveryTips[weather]?.[type] : null
  return deliveryTip ?? modeTips[weather][mode]
}

// Junta a dica do tipo com as dicas do jeito de atender, em frases.
function actions(weather, business) {
  const list = [
    pickTip(typeTips[weather], business),
    ...business.serviceModes.map((mode) => getModeTip(weather, mode, business.type)),
  ]
  return list
    .filter(Boolean)
    .map((text) => `${capitalize(text)}.`)
    .join(' ')
}

// Dicas para o negócio conforme a previsão (regras simples, sem IA).
// Cada regra junta TODOS os dias que passam do limite.
export function getWeatherTips(days, business) {
  const tips = []
  const rainyDays = days.filter((day) => day.rain >= RAIN_LIMIT)
  const hotDays = days.filter((day) => day.max >= HOT_LIMIT)
  const coldDays = days.filter((day) => day.min <= COLD_LIMIT)

  if (rainyDays.length > 0) {
    const most = Math.max(...rainyDays.map((day) => day.rain))
    tips.push(
      `Chuva ${joinDays(rainyDays, days.length)} (até ${most}% de chance). ${actions('rain', business)}`,
    )
  }
  if (hotDays.length > 0) {
    const most = Math.max(...hotDays.map((day) => day.max))
    tips.push(
      `Calor ${joinDays(hotDays, days.length)} (até ${most}°). ${actions('hot', business)}`,
    )
  }
  if (coldDays.length > 0) {
    const least = Math.min(...coldDays.map((day) => day.min))
    tips.push(
      `Frio ${joinDays(coldDays, days.length)} (até ${least}°). ${actions('cold', business)}`,
    )
  }
  if (tips.length === 0) {
    tips.push(`Semana tranquila. ${actions('calm', business)}`)
  }
  return tips.map(capitalize)
}
