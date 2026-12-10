// Data comercial: o que preparar, conforme o que o negócio faz.
const commercialTips = {
  restaurante: 'Data comercial: monte um cardápio especial e abra reservas com antecedência.',
  padaria: 'Data comercial: abra encomendas de bolos, tortas e cestas com antecedência.',
  mercado: 'Data comercial: reforce o estoque dos itens mais procurados e das bebidas.',
  loja: 'Data comercial: prepare a vitrine, kits de presente e embalagens.',
  beleza: 'Data comercial: abra mais horários e ofereça pacotes ou vale-presente.',
  saude: 'Data comercial: que tal um vale-presente ou um pacote de cuidados?',
  domicilio: 'Data comercial: organize a agenda, porque muita gente quer a casa pronta antes da data.',
  escritorio: 'Data comercial: avise os clientes sobre prazos e horários nesses dias.',
  outro: 'Data comercial: reforce o estoque e divulgue suas ofertas com antecedência.',
}

// Feriado chegando (menos de uma semana): o que confirmar.
const soonTips = {
  restaurante: 'Falta menos de uma semana: confirme a escala, as reservas e o estoque.',
  padaria: 'Falta menos de uma semana: confirme as encomendas, a escala e o horário.',
  mercado: 'Falta menos de uma semana: reforce o estoque e confirme as entregas dos fornecedores.',
  loja: 'Falta menos de uma semana: confirme o horário e avise os clientes nas redes.',
  beleza: 'Falta menos de uma semana: avise quem tem horário marcado no feriado.',
  saude: 'Falta menos de uma semana: remarque as consultas do feriado e avise os pacientes.',
  domicilio: 'Falta menos de uma semana: remarque as visitas do feriado e avise os clientes.',
  escritorio: 'Falta menos de uma semana: avise os prazos e o horário de atendimento.',
  outro: 'Falta menos de uma semana: confirme horários, estoque e avise os clientes.',
}

// Dica para o negócio em cada feriado (regras simples, sem IA).
export function getHolidayTip(holiday, days, bridge, type = 'outro') {
  if (days < 0) {
    return 'Esse já passou. Que tal anotar o que funcionou para o próximo ano?'
  }
  if (holiday.kind === 'birthday') {
    return 'Aniversário na equipe: que tal um bolo ou uma mensagem especial?'
  }
  if (holiday.kind === 'commercial') {
    return commercialTips[type] ?? commercialTips.outro
  }
  if (bridge) {
    return 'Planeje a escala da equipe e avise os clientes se vai emendar.'
  }
  if (holiday.types.includes('Optional')) {
    return 'Ponto facultativo: decida se vai abrir e avise a equipe com antecedência.'
  }
  if (days <= 7) {
    return soonTips[type] ?? soonTips.outro
  }
  return 'Anote na agenda e avise seus clientes sobre o horário de funcionamento.'
}
