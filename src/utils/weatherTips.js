import { daysUntil, weekdayName } from './dates.js'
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
const typeTips = {
  rain: {
    restaurante: 'reforce o delivery e deixe um tapete na entrada para ninguém escorregar',
    padaria: 'prepare mais pedidos para retirar e café para viagem',
    mercado: 'deixe guarda-chuvas, capas e itens de última hora perto do caixa',
    loja: 'a rua esvazia com chuva: aposte em vendas pelo WhatsApp e pelas redes',
    beleza: 'confirme os horários na véspera, porque chuva costuma causar faltas',
    saude: 'confirme as consultas na véspera e ofereça remarcar sem custo',
    domicilio: 'confirme as visitas na véspera e proteja ferramentas e materiais',
    escritorio: 'ofereça atendimento on-line para quem preferir não sair de casa',
    outro: 'avise os clientes e deixe guarda-chuvas na entrada',
  },
  hot: {
    restaurante: 'reforce bebidas geladas, sucos e pratos leves',
    padaria: 'destaque sucos, sorvetes e salgados leves, e cuidado com doces que derretem',
    mercado: 'reforce gelo, água e bebidas geladas',
    loja: 'destaque roupas leves e acessórios de verão na vitrine',
    beleza: 'climatize o espaço e ofereça água a quem chegar',
    saude: 'deixe água na recepção e lembre os pacientes de se hidratarem',
    domicilio: 'leve água e deixe o serviço mais pesado para longe do horário mais quente',
    escritorio: 'mantenha o ambiente fresco e ofereça água a quem vier',
    outro: 'reforce a ventilação do espaço e ofereça água',
  },
  cold: {
    restaurante: 'aposte em sopas, caldos e bebidas quentes',
    padaria: 'reforce café, chocolate quente e pães saindo do forno',
    mercado: 'destaque itens para sopa, chás e bebidas quentes',
    loja: 'coloque casacos, malhas e acessórios de frio na vitrine',
    beleza: 'ofereça chá ou café e deixe o espaço aquecido',
    saude: 'reforce na recepção os cuidados contra gripes e resfriados',
    domicilio: 'marque os serviços externos nos horários mais quentes do dia',
    escritorio: 'ofereça café e chá a quem vier ao escritório',
    outro: 'ofereça bebidas quentes e deixe o espaço aconchegante',
  },
  calm: {
    restaurante: 'bom momento para mesas na calçada e promoções de fim de tarde',
    padaria: 'aproveite para caprichar na vitrine e vender na porta',
    mercado: 'bom momento para receber os fornecedores e repor o estoque',
    loja: 'aproveite o movimento na rua para ações na calçada',
    beleza: 'bom momento para divulgar os horários livres da semana',
    saude: 'aproveite para encaixar consultas e exames',
    domicilio: 'ótimo para adiantar os serviços externos',
    escritorio: 'bom momento para visitas e reuniões presenciais',
    outro: 'bom momento para ações na calçada e entregas sem atraso',
  },
}

// Dica extra conforme o jeito de atender ("Como você atende?").
const modeTips = {
  rain: {
    delivery: 'combine prazos maiores com os entregadores',
    externa: 'cubra ou recolha as mesas de fora',
    visita: 'avise que as visitas podem atrasar um pouco',
  },
  hot: {
    delivery: 'use bolsas térmicas nas entregas',
    externa: 'garanta sombra nas mesas de fora',
    visita: 'leve água e protetor solar para as visitas',
  },
  cold: {
    delivery: 'embale bem para tudo chegar quentinho',
    externa: 'ofereça mantas ou leve as mesas para dentro',
  },
  calm: {
    externa: 'aproveite as mesas ao ar livre',
  },
}

// Junta a dica do tipo com as dicas do jeito de atender, em frases.
function actions(weather, business) {
  const list = [typeTips[weather][business.type] ?? typeTips[weather].outro]
  business.serviceModes.forEach((mode) => {
    // quem já vai à casa do cliente recebe isso na dica do tipo
    if (mode === 'visita' && business.type === 'domicilio') return
    const tip = modeTips[weather][mode]
    if (tip) list.push(tip)
  })
  return list.map((text) => `${capitalize(text)}.`).join(' ')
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
