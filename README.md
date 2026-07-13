# PosBank MFE Dashboard

Microfrontend de dashboard do PosBank, construído com Angular 21 e Native Federation.

Este projeto expõe a rota remota de dashboard para ser consumida pelo shell/container da plataforma.

## Tecnologias

- Angular 21
- Native Federation (`@angular-architects/native-federation`)
- NgRx Store + Effects
- ApexCharts (`apexcharts` + `ng-apexcharts`)
- Vitest (testes unitários)

## Requisitos

- Node.js `>= 22`
- npm `>= 11`

## Instalação

```bash
npm install
```

## Como executar localmente

```bash
npm start
```

- Servidor local: `http://localhost:4203`
- O projeto usa configuração de `serve` com Native Federation e headers CORS/no-cache para facilitar integração entre MFEs.

## Scripts disponíveis

```bash
npm start      # sobe a aplicação em modo desenvolvimento
npm run build  # gera build de produção em dist/mfe-dashboard
npm run watch  # build em modo watch (development)
npm test       # executa testes unitários
```

## Arquitetura (resumo)

```text
src/app/
	dashboard/                  # feature principal do dashboard
	models/                     # tipagens de domínio
	services/                   # acesso a dados HTTP
	state/transactions/         # ações, reducer, selectors, effects
src/env/                      # variáveis de ambiente
```

## Roteamento

- Rota inicial redireciona para `/dashboard`.
- A feature de dashboard é carregada por lazy loading.

## Exposição via Federation

Em `federation.config.js`, este MFE expõe:

- `./DashboardRoute` -> `./src/app/dashboard/dashboard-remote.module.ts`

Nome do remote:

- `mfeDashboard`

## Dados e cache

- A URL base da API está em `src/env/environment*.ts`.
- Transações podem ser cacheadas em `localStorage` na chave:
	- `pos-bank-transactions`

## Build

```bash
npm run build
```

Saída padrão:

- `dist/mfe-dashboard`

## Testes

```bash
npm test
```

O projeto está configurado para testes unitários com Vitest através do builder do Angular.

## Observações

- O projeto usa Angular standalone (v20+), com roteamento e providers por feature.
- Integrações com o shell host dependem da configuração de federation no ambiente consumidor.
