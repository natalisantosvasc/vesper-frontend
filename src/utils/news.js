// Novidades do Vésper: aparecem no sininho do topo.
// Para avisar de uma função nova, acrescente um item NO COMEÇO da lista, com um id novo.
// Só entra o que muda algo para quem usa (correções pequenas ficam de fora).
import {
  BUSINESS_STORAGE_KEY,
  NEWS_STORAGE_KEY,
  SUPPLIERS_STORAGE_KEY,
  TEAM_STORAGE_KEY,
} from './constants.js'
import { readFromStorage, saveToStorage } from './download.js'

// action.to = página que abre; sem "to", o botão abre o Meu negócio
export const news = [
  {
    id: 'mensagens-parceiros',
    date: '2026-12-15',
    title: 'Mensagens para parceiros',
    text: 'Escreva para fornecedores, clientes e prestadores de serviço em poucos cliques.',
    action: { label: 'Experimentar', to: '/parceiros' },
  },
  {
    id: 'modelo-planilha',
    date: '2026-12-15',
    title: 'Aniversários por planilha',
    text: 'Veja o modelo, baixe, preencha e envie os aniversários da equipe de uma vez.',
    action: { label: 'Adicionar equipe' },
  },
  {
    id: 'horarios-separados',
    date: '2026-12-15',
    title: 'Horários separados',
    text: 'Defina um horário para a semana, outro para o fim de semana e outro para os feriados.',
    action: { label: 'Configurar' },
  },
]

export function markNewsAsSeen() {
  saveToStorage(NEWS_STORAGE_KEY, news[0].id)
}

// Quantas novidades a pessoa ainda não viu.
export function countUnseenNews() {
  const lastSeen = readFromStorage(NEWS_STORAGE_KEY)
  const alreadyUsesVesper = [BUSINESS_STORAGE_KEY, TEAM_STORAGE_KEY, SUPPLIERS_STORAGE_KEY].some(
    (key) => readFromStorage(key) !== null,
  )

  // primeira visita: tudo é novo, então só avisa do que chegar daqui para a frente
  if (lastSeen === null && !alreadyUsesVesper) {
    markNewsAsSeen()
    return 0
  }

  // a lista vai da mais nova para a mais antiga: a posição da última vista é o total de novas
  const position = news.findIndex((item) => item.id === lastSeen)
  return position === -1 ? news.length : position
}
