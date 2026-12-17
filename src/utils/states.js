// Estados do Brasil e os seus feriados estaduais (não vêm de API: ficam aqui).
// Conferidos em dezembro de 2026 nos decretos e tribunais dos estados e na
// biblioteca aberta "holidays". Datas em que as fontes discordam ficaram de fora.
//
// Como escrever a data:
//   '07-09'    dia fixo (9 de julho)
//   'P+8'      dias depois da Páscoa (P-47 = terça de Carnaval)
//   'D08-11'   o primeiro domingo a partir de 11 de agosto
export const states = [
  {
    uf: 'AC',
    name: 'Acre',
    holidays: [
      ['01-20', 'Dia do Católico'],
      ['01-23', 'Dia do Evangélico'],
      ['03-08', 'Dia Internacional da Mulher'],
      ['06-15', 'Aniversário do Acre'],
      ['09-05', 'Dia da Amazônia'],
      ['11-17', 'Tratado de Petrópolis'],
    ],
  },
  {
    uf: 'AL',
    name: 'Alagoas',
    holidays: [
      ['06-24', 'São João'],
      ['06-29', 'São Pedro'],
      ['09-16', 'Emancipação Política de Alagoas'],
      ['11-30', 'Dia do Evangélico'],
    ],
  },
  {
    uf: 'AP',
    name: 'Amapá',
    holidays: [
      ['03-19', 'São José'],
      ['07-25', 'São Tiago'],
      ['09-13', 'Criação do Território do Amapá'],
    ],
  },
  { uf: 'AM', name: 'Amazonas', holidays: [['09-05', 'Elevação do Amazonas a província']] },
  { uf: 'BA', name: 'Bahia', holidays: [['07-02', 'Independência da Bahia']] },
  { uf: 'CE', name: 'Ceará', holidays: [['03-25', 'Data Magna do Ceará']] },
  { uf: 'DF', name: 'Distrito Federal', holidays: [['11-30', 'Dia do Evangélico']] },
  { uf: 'ES', name: 'Espírito Santo', holidays: [['P+8', 'Nossa Senhora da Penha']] },
  { uf: 'GO', name: 'Goiás', holidays: [['07-26', 'Fundação da Cidade de Goiás']] },
  { uf: 'MA', name: 'Maranhão', holidays: [['07-28', 'Adesão do Maranhão à Independência']] },
  { uf: 'MT', name: 'Mato Grosso', holidays: [] },
  { uf: 'MS', name: 'Mato Grosso do Sul', holidays: [['10-11', 'Criação do Estado']] },
  // a data magna de Minas é 21 de abril, junto com Tiradentes
  { uf: 'MG', name: 'Minas Gerais', holidays: [['04-21', 'Data Magna de Minas Gerais']] },
  { uf: 'PA', name: 'Pará', holidays: [['08-15', 'Adesão do Pará à Independência']] },
  { uf: 'PB', name: 'Paraíba', holidays: [['08-05', 'Fundação da Paraíba']] },
  { uf: 'PR', name: 'Paraná', holidays: [] },
  { uf: 'PE', name: 'Pernambuco', holidays: [['03-06', 'Revolução Pernambucana']] },
  { uf: 'PI', name: 'Piauí', holidays: [['10-19', 'Dia do Piauí']] },
  {
    uf: 'RJ',
    name: 'Rio de Janeiro',
    holidays: [
      ['P-47', 'Carnaval'],
      ['04-23', 'São Jorge'],
    ],
  },
  { uf: 'RN', name: 'Rio Grande do Norte', holidays: [['10-03', 'Mártires de Cunhaú e Uruaçu']] },
  { uf: 'RS', name: 'Rio Grande do Sul', holidays: [['09-20', 'Revolução Farroupilha']] },
  { uf: 'RO', name: 'Rondônia', holidays: [['01-04', 'Criação do Estado']] },
  { uf: 'RR', name: 'Roraima', holidays: [['10-05', 'Criação do Estado']] },
  {
    uf: 'SC',
    name: 'Santa Catarina',
    // por lei, os dois são comemorados no domingo
    holidays: [
      ['D08-11', 'Dia de Santa Catarina'],
      ['D11-25', 'Santa Catarina de Alexandria'],
    ],
  },
  { uf: 'SP', name: 'São Paulo', holidays: [['07-09', 'Revolução Constitucionalista']] },
  { uf: 'SE', name: 'Sergipe', holidays: [['07-08', 'Emancipação Política de Sergipe']] },
  {
    uf: 'TO',
    name: 'Tocantins',
    holidays: [
      ['09-08', 'Nossa Senhora da Natividade'],
      ['10-05', 'Criação do Estado'],
    ],
  },
]

export function getState(uf) {
  return states.find((state) => state.uf === uf)
}

// "Pedro Leopoldo, MG" (sem estado, fica só a cidade)
export function formatCity(city, uf) {
  return uf ? `${city}, ${uf}` : city
}
