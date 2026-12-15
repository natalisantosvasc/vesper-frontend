// Mensagens prontas para um parceiro (página Parceiros).
// São em português porque o CNPJ só existe no Brasil.
import { getHoursForDate } from './hours.js'
import { buildMessage } from './messages.js'

// O que a empresa consultada é para o negócio.
export const partnerRoles = [
  { value: 'supplier', label: 'Fornecedor' },
  { value: 'service', label: 'Prestador de serviço' },
  { value: 'client', label: 'Cliente' },
  { value: 'partner', label: 'Parceria' },
]

const topics = {
  quote: { value: 'quote', label: 'Pedir orçamento' },
  proposal: { value: 'proposal', label: 'Propor parceria' },
  data: { value: 'data', label: 'Confirmar dados' },
  holiday: { value: 'holiday', label: 'Avisar feriado' },
}

// Só os assuntos que fazem sentido: não se pede orçamento para um cliente.
export const partnerTopics = {
  supplier: [topics.quote, topics.data, topics.holiday],
  service: [topics.quote, topics.data, topics.holiday],
  client: [topics.data, topics.holiday],
  partner: [topics.proposal, topics.holiday],
}

// Para quem é o aviso de feriado, nas mensagens do Calendário.
const holidayAudiences = {
  supplier: 'fornecedores',
  service: 'empresas',
  client: 'clientes',
  partner: 'empresas',
}

// "Olá, equipe Padaria Sol! Aqui é da empresa Salão da Nati."
function greeting(partner, business) {
  const name = business.name.trim()
  const hello = `Olá, equipe ${partner.name}!`
  return name ? `${hello} Aqui é da empresa ${name}.` : hello
}

export function buildQuoteMessage(partner, business, role) {
  if (role === 'service') {
    return `${greeting(partner, business)}\n\nGostaríamos de pedir um orçamento para um serviço:\n\n[conte aqui o que você precisa]\n\nVocês podem nos enviar:\n\n- valor e formas de pagamento\n- prazo e datas disponíveis\n- se há garantia e nota fiscal\n\nDesde já, agradecemos!`
  }
  return `${greeting(partner, business)}\n\nGostaríamos de pedir um orçamento. Vocês podem nos enviar:\n\n- produtos e preços\n- formas de pagamento\n- prazo de entrega\n- pedido mínimo, se houver\n\nDesde já, agradecemos!`
}

export function buildProposalMessage(partner, business) {
  return `${greeting(partner, business)}\n\nConhecemos o trabalho de vocês e achamos que podemos nos ajudar. Pensamos em:\n\n- indicar clientes um para o outro\n- fazer uma ação ou promoção juntos\n\nPodemos conversar sobre isso nesta semana?\n\nObrigado!`
}

// Não pede dados bancários de propósito: é um golpe comum por mensagem.
export function buildDataMessage(partner, business, role) {
  if (role === 'client') {
    return `${greeting(partner, business)}\n\nPara emitir a nota fiscal sem erro, vocês podem confirmar estes dados?\n\n- Empresa: ${partner.name}\n- CNPJ: ${partner.cnpj}\n\nE nos informar, por favor, o e-mail que deve receber a nota.\n\nDesde já, agradecemos!`
  }
  return `${greeting(partner, business)}\n\nEstamos atualizando o nosso cadastro. Vocês podem confirmar se está tudo certo?\n\n- Empresa: ${partner.name}\n- CNPJ: ${partner.cnpj}\n\nE nos informar, por favor:\n\n- nome e telefone de quem cuida do nosso atendimento\n- e-mail para contato\n\nDesde já, agradecemos!`
}

// Usa a mesma mensagem do Calendário para cada público, com o nome da empresa.
export function buildHolidayMessage(partner, business, role, holiday, status) {
  const text = buildMessage({
    holiday,
    business,
    audience: holidayAudiences[role],
    lang: 'pt',
    status,
    hours: getHoursForDate(holiday, business),
  })
  return text.replace('Olá!', () => `Olá, equipe ${partner.name}!`)
}
