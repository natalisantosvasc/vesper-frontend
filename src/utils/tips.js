import { pickTip } from './business.js'

// Data comercial: o que preparar, conforme o que o negócio faz.
const commercialTips = {
  restaurante: {
    local: 'Data comercial: monte um cardápio especial e abra reservas com antecedência.',
    away: 'Data comercial: monte um cardápio especial e abra encomendas com antecedência.',
  },
  padaria: 'Data comercial: abra encomendas de bolos, tortas e cestas com antecedência.',
  mercado: 'Data comercial: reforce o estoque dos itens mais procurados e das bebidas.',
  loja: {
    local: 'Data comercial: prepare a vitrine, kits de presente e embalagens.',
    away: 'Data comercial: prepare kits de presente e avise até quando dá para pedir e receber a tempo.',
  },
  beleza: 'Data comercial: abra mais horários e ofereça pacotes ou vale-presente.',
  saude: 'Data comercial: avise os pacientes se os horários mudarem nesses dias.',
  farmacia: 'Data comercial: monte kits de presente com perfumaria e cuidados pessoais.',
  domicilio: 'Data comercial: organize a agenda, porque muita gente quer a casa pronta antes da data.',
  eventos: 'Data comercial: divulgue pacotes e abra a agenda cedo, porque essas datas enchem rápido.',
  tecnologia: 'Data comercial: evite mudanças grandes no site ou no sistema na véspera e combine o plantão.',
  escritorio: 'Data comercial: avise os clientes sobre prazos e horários nesses dias.',
  outro: 'Data comercial: prepare-se para mais procura e divulgue suas ofertas com antecedência.',
}

// Feriado chegando (menos de uma semana): o que confirmar.
const soonTips = {
  restaurante: {
    local: 'Falta menos de uma semana: confirme a escala, as reservas e o estoque.',
    away: 'Falta menos de uma semana: confirme a escala, as encomendas e o estoque.',
  },
  padaria: 'Falta menos de uma semana: confirme as encomendas, a escala e o horário.',
  mercado: 'Falta menos de uma semana: reforce o estoque e confirme as entregas dos fornecedores.',
  loja: 'Falta menos de uma semana: confirme o horário e avise os clientes nas redes.',
  beleza: 'Falta menos de uma semana: avise quem tem horário marcado no feriado.',
  saude: 'Falta menos de uma semana: remarque os atendimentos do feriado e avise os pacientes.',
  farmacia: 'Falta menos de uma semana: confirme o horário, a escala e os itens mais procurados.',
  domicilio: 'Falta menos de uma semana: remarque as visitas do feriado e avise os clientes.',
  eventos: 'Falta menos de uma semana: confirme endereço, horário e materiais das festas marcadas.',
  tecnologia: 'Falta menos de uma semana: ajuste os prazos, combine o plantão e avise os clientes.',
  escritorio: 'Falta menos de uma semana: avise os prazos e o horário de atendimento.',
  outro: 'Falta menos de uma semana: confirme os horários e avise os clientes.',
}

// Dica para o negócio em cada feriado (regras simples, sem IA).
export function getHolidayTip(holiday, days, bridge, business) {
  if (days < 0) {
    return 'Esse já passou. Que tal anotar o que funcionou para o próximo ano?'
  }
  if (holiday.kind === 'birthday') {
    return 'Aniversário na equipe: que tal um bolo ou uma mensagem especial?'
  }
  if (holiday.kind === 'commercial') {
    return pickTip(commercialTips, business)
  }
  if (bridge) {
    return 'Planeje a escala da equipe e avise os clientes se vai emendar.'
  }
  if (holiday.types.includes('Optional')) {
    return 'Ponto facultativo: decida se vai abrir e avise a equipe com antecedência.'
  }
  if (days <= 7) {
    return pickTip(soonTips, business)
  }
  return 'Anote na agenda e avise seus clientes sobre o horário de funcionamento.'
}
