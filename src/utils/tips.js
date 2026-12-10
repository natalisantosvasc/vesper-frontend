// Dica para o negócio em cada feriado (regras simples, sem IA).
export function getHolidayTip(holiday, days, bridge) {
  if (days < 0) {
    return 'Esse já passou. Que tal anotar o que funcionou para o próximo ano?'
  }
  if (holiday.kind === 'birthday') {
    return 'Aniversário na equipe: que tal um bolo ou uma mensagem especial?'
  }
  if (holiday.kind === 'commercial') {
    return 'Data comercial: reforce o estoque e divulgue suas ofertas com antecedência.'
  }
  if (bridge) {
    return 'Planeje a escala da equipe e avise os clientes se vai emendar.'
  }
  if (holiday.types.includes('Optional')) {
    return 'Ponto facultativo: decida se vai abrir e avise a equipe com antecedência.'
  }
  if (days <= 7) {
    return 'Falta menos de uma semana: confirme horários, estoque e avise os clientes.'
  }
  return 'Anote na agenda e avise seus clientes sobre o horário de funcionamento.'
}
