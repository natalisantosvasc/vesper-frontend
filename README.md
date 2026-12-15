# Vésper

**Seu negócio preparado na véspera.**

O Vésper é um aplicativo web para pequenos negócios se organizarem com antecedência. Ele reúne feriados, datas comerciais, aniversários da equipe, a previsão do tempo e a consulta de parceiros pelo CNPJ, e já prepara as mensagens para avisar clientes, equipe e fornecedores.

Projeto final do curso de Desenvolvimento Web da TripleTen (aplicativo front-end com API de terceiros).

- Site: https://meuvesper.com.br
- Autora: [Nátali S. Vasconcellos](https://github.com/natalisantosvasc)

## Funcionalidades

- **Início:** próxima data importante com contagem regressiva, alerta de possível emenda, próximo aniversário da equipe e atalho para o clima.
- **Calendário:** feriados nacionais, datas comerciais e aniversários da equipe, cada tipo com a sua cor.
  - O Brasil é fixo. Outros países entram pela lista **Mais países**, com os feriados nacionais (e as datas comerciais dos Estados Unidos, Portugal, Argentina e México).
  - Visão **Mês**, com a grade do mês e os cartões das datas.
  - Visão **Ano**, com as próximas datas primeiro e depois as que já passaram, 3 de cada vez, no botão "Mostrar mais".
  - Filtros por ano e tipo de data.
- **Mensagens prontas:** textos para clientes, funcionários e fornecedores em português, inglês e espanhol, com as opções "Vamos abrir", "Não vamos abrir", "Vamos emendar" e horário especial no dia. Festas e startups têm textos próprios, que falam em "atender" no lugar de "abrir". Dá para copiar o texto ou enviar direto pelo WhatsApp.
- **Aniversários da equipe:** cadastro manual ou por planilha CSV, com modelo para visualizar e baixar.
- **Clima:** previsão de 7 dias com dicas feitas para o tipo de negócio (restaurante, salão, loja, festas e recreação, startup...) e para o jeito de atender (no local, delivery, visitas, mesas ao ar livre ou on-line) quando há chuva, calor ou frio. Ao digitar a cidade, aparece uma lista de sugestões com estado e país para escolher a cidade certa. Com o "Meu negócio" preenchido, a página já abre na cidade e no estado da empresa.
- **Parceiros:** consulta do CNPJ de fornecedores, prestadores de serviço e outras empresas, com validação do número (inclusive o CNPJ com letras), situação da empresa (ativa ou não), lista de parceiros salvos e mensagens prontas para fornecedores, prestadores de serviço, clientes e parcerias (orçamento, dados da nota fiscal, proposta de parceria e aviso do próximo feriado).
- **Meu negócio:** nome, tipo, estado, cidade e horários do negócio (segunda a sexta, fim de semana e feriados), usados nas mensagens e no clima.
- **Tela clara ou escura:** botão com sol e lua no topo; a escolha fica salva no navegador.
- **Privacidade:** os dados ficam salvos só no navegador de cada pessoa (localStorage); só a cidade (Open-Meteo) e o CNPJ digitado (BrasilAPI) são enviados para as consultas. Há opção de baixar e restaurar uma cópia em arquivo `.json`. A página inicial tem o passo a passo para levar os dados para outro navegador ou aparelho.

## APIs usadas

Todas são gratuitas e não precisam de chave.

| API | Para quê |
| --- | --- |
| [Nager.Date](https://date.nager.at) | Feriados nacionais de cada país |
| [Open-Meteo](https://open-meteo.com) | Busca de cidades e previsão do tempo |
| [BrasilAPI](https://brasilapi.com.br) | Dados do CNPJ na Receita Federal |

## Segurança

- Sem login, sem senhas e sem chaves de API no código.
- Arquivos enviados (planilha e cópia dos dados) são conferidos campo por campo.
- Cabeçalhos de proteção no arquivo `public/_headers`: o site só roda código próprio, só conversa com as APIs da lista e não abre dentro de outros sites.

## Tecnologias

- React 19 e React Router
- Vite
- JavaScript (ES6+), com as requisições feitas pela API Fetch
- CSS com a metodologia BEM, Flexbox e Grid
- Layout responsivo de 320px até telas grandes
- Fonte Inter guardada no projeto (`@font-face`) e ícones em SVG
- ESLint

## Estrutura

```
src/
├── components/   componentes React, cada um com seu .jsx e .css
├── utils/        requisições às APIs, localStorage e funções de datas, mensagens e dicas
│   └── constants.js   endereços das APIs, limites e outros valores fixos
├── vendor/       fonte Inter (pasta fonts) e o @font-face
└── assets/       imagens
```

## Como rodar o projeto

É preciso ter o [Node.js](https://nodejs.org) instalado.

```bash
git clone https://github.com/natalisantosvasc/vesper-frontend.git
cd vesper-frontend
npm install
npm run dev
```

Outros comandos:

- `npm run build`: gera a versão final na pasta `dist`
- `npm run preview`: abre a versão final no navegador
- `npm run lint`: confere o código com o ESLint

## Próximos passos

- Feriados estaduais e municipais
- Lembretes antes de cada data
