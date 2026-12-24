# 🎸 SilverHand

<img src="docs/imagens/home.jpg" alt="Página inicial do SilverHand, com o Johnny no hero" width="100%" />

**A loja de guitarras que o Johnny Silverhand abriria se tivesse largado o Samurai.**

SilverHand é um e-commerce full-stack de instrumentos de corda (guitarras, contrabaixos e violões). Tem catálogo com filtros na URL, carrinho, checkout com Pix e cartão simulados, acompanhamento de pedidos e painel administrativo.

> Inicialmente, foi desenvolvido como projeto final da disciplina de **Programação Web** na Fatec, porém, tive a liberdade criativa e tentei focar na implementação de Clean Architecture.

**Demo online:** [silverhand-demo.vercel.app](https://silverhand-demo.vercel.app). Roda só no navegador, sem servidor, e já abre logada numa conta de administrador.

## Telas

<img src="docs/imagens/produto.jpg" alt="Página da guitarra PRS SE NF3 laranja, com galeria, preço, avaliações e formas de pagamento" width="100%" />

<img src="docs/imagens/catalogo.jpg" alt="Catálogo de guitarras com filtros, avaliações e preços" width="100%" />

<img src="docs/imagens/carrinho.jpg" alt="Carrinho aberto com um violão Martin, uma Stratocaster e uma PRS" width="100%" />

## O que a loja faz

- **Catálogo:** busca, filtros por categoria, cordas, marca e preço, ordenação e paginação. Tudo fica na URL, então dá para compartilhar e voltar no histórico.
- **Produto:** galeria, especificações, estoque, parcelamento calculado pela API e a "lenda" do instrumento na voz do Johnny.
- **Avaliações:** nota de 1 a 5 estrelas e comentário opcional, só de quem comprou o instrumento. A média aparece nos cards e na página do produto, com a distribuição das notas, e cada cliente vê as suas avaliações no perfil. O seed já traz avaliações de exemplo.
- **Carrinho e checkout:** limite pelo estoque, endereço preenchido pelo CEP (ViaCEP), frete por região, 10% de desconto no Pix e cartão em até 10x.
- **Pedidos:** timeline de status em linguagem de turnê ("passagem de som", "na estrada", "no palco"), cancelamento e nova tentativa de pagamento.
- **Conta:** cadastro, login com refresh token, recuperação de senha por e-mail, perfil, endereço e foto.
- **Admin:** resumo da loja, pedidos com mudança de status, cadastro de instrumentos com fotos e arquivamento, e gestão de papéis dos usuários.
- **Extras:** jukebox de rock clássico (vídeos oficiais do YouTube, carregados só no clique).

## Stack

- **Front-end:** React 19 (com React Compiler), TypeScript, Vite 8, Tailwind CSS 4, React Router 7, TanStack Query, Zustand, React Hook Form e Zod.
- **Back-end:** Node.js, Express 5, Prisma 7 com PostgreSQL 17, Zod (validação e OpenAPI), JWT em cookies `httpOnly`, Pino, Nodemailer e Cloudinary (opcional).
- **Testes:** Vitest, Testing Library, MSW, Supertest, Playwright e axe-core.
- **Infra:** pnpm workspaces, Docker Compose (Postgres, Mailpit, Adminer e o perfil completo), GitHub Actions, ESLint, Prettier, Husky e commitlint.

## Como rodar localmente

**Pré-requisitos:** [Node.js](https://nodejs.org) 24 ou superior (o `.nvmrc` indica a versão usada), [pnpm](https://pnpm.io) 12 e [Docker](https://www.docker.com) em execução.

```bash
git clone https://github.com/CristianDaniel1/silverhand-fullstack.git
cd silverhand-fullstack
pnpm install
pnpm setup   # cria os .env, sobe Postgres e Mailpit, aplica as migrations e popula o banco
pnpm dev     # loja e API juntas
```

O `pnpm setup` pode rodar de novo sem apagar dados.

| Serviço                          | Endereço                                                      |
| -------------------------------- | ------------------------------------------------------------- |
| Loja                             | [http://localhost:5173](http://localhost:5173)                |
| API                              | [http://localhost:3000/api/v1](http://localhost:3000/api/v1)  |
| Documentação da API (OpenAPI)    | [http://localhost:3000/docs](http://localhost:3000/docs)      |
| Mailpit (e-mails de recuperação) | [http://localhost:8025](http://localhost:8025)                |
| Adminer (banco, opcional)        | `pnpm db:up` e [http://localhost:8080](http://localhost:8080) |

### Tudo em containers (opcional)

```bash
pnpm docker:up     # constrói e sobe API e loja além da infraestrutura
pnpm docker:down
```

A loja fica em [http://localhost:8081](http://localhost:8081). O nginx serve o front e repassa `/api` para a API, então os dois ficam na mesma origem. Esse modo usa um banco próprio (`silverhand_full`), sem mexer nos dados do `pnpm dev`. No dia a dia, prefira `pnpm dev`, que tem hot reload.

### Variáveis de ambiente

- `.env` (raiz): credenciais e portas dos containers e o segredo da API em container. Modelo: `.env.example`.
- `server/.env`: configuração da API. Modelo: `server/.env.example`. Os e-mails vão para o Mailpit; sem Cloudinary, as fotos ficam numa pasta local servida pela API.
- `server/.env.test`: banco dos testes. Modelo: `server/.env.test.example`.
- `client/.env`: endereço da API (`VITE_API_URL`) e, em produção, o endereço público do site (`VITE_SITE_URL`). Modelo: `client/.env.example`.

## API

Todas as rotas ficam sob `/api/v1`. A documentação completa é gerada das próprias validações e fica em `/docs` com o projeto rodando.

| Recurso      | Principais rotas                                                                                                             |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Autenticação | `POST /auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`, `GET /auth/check`                                     |
| Senha        | `POST /auth/request-password-reset`, `POST /auth/reset-password`                                                             |
| Catálogo     | `GET /instruments` (filtros, busca, ordenação e paginação), `GET /instruments/facets`, `GET /instruments/:idOrSlug`          |
| Avaliações   | `GET /instruments/:id/reviews`, `GET`, `PUT` e `DELETE /instruments/:id/reviews/me`, `GET /reviews/mine`                     |
| Carrinho     | `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:id`, `DELETE /cart/items/:id`, `DELETE /cart`                           |
| Pedidos      | `GET /orders/quote`, `POST /orders`, `GET /orders/mine`, `GET /orders/:id`, `POST /orders/:id/cancel`                        |
| Pagamento    | `POST /orders/:id/payment/pix/confirm`, `POST /orders/:id/payment/card`                                                      |
| Conta        | `PUT /users/:id`, `PATCH /users/:id/password`, `PUT /users/:id/profile-picture`                                              |
| Admin        | `GET /admin/summary`, instrumentos e fotos, `GET /orders`, `PATCH /orders/:id/status`, `GET /users`, `PATCH /users/:id/role` |

Os erros seguem sempre o formato `{ "error": "mensagem", "code": "OUT_OF_STOCK", "details": [...] }`.

## Arquitetura

O repositório é um monorepo com dois pacotes, `client/` (React) e `server/` (Express), que conversam por HTTP.

### Back-end: Clean Architecture

As setas mostram quem depende de quem: todas apontam para dentro, na direção do domínio.

```mermaid
flowchart TD
  MAIN["<b>main</b><br/>container que instancia e liga tudo"]
  PRES["<b>presentation</b><br/>rotas, controllers, validação e middlewares"]
  INFRA["<b>infrastructure</b><br/>Prisma, JWT, e-mail, imagens e pagamento simulado"]
  APP["<b>application</b><br/>casos de uso e portas"]
  DOM["<b>domain</b><br/>entidades, regras e contratos dos repositórios"]

  MAIN --> PRES
  MAIN --> INFRA
  PRES -->|chama os casos de uso| APP
  INFRA -.->|implementa as portas| APP
  INFRA -.->|implementa os repositórios| DOM
  APP --> DOM
```

- **O domínio não conhece ninguém.** Preço, limites do carrinho, status do pedido e avaliações são regras em TypeScript puro, testadas sem banco.
- **A aplicação só conhece interfaces.** Um caso de uso pede um `PaymentGateway` ou um `UnitOfWork`, sem saber que por trás há um pagamento simulado e o Prisma. Trocar o Cloudinary por uma pasta local, por exemplo, não muda nenhum caso de uso.
- **O lint protege as camadas.** Importar Express, Prisma ou Zod no domínio ou na aplicação é erro de ESLint e quebra o CI.

### Front-end: organizado por features

```mermaid
flowchart LR
  APP["<b>app</b><br/>rotas, layouts e providers"] --> PAGES["<b>pages</b><br/>uma por rota"]
  PAGES --> FEATURES["<b>features</b><br/>catalog, cart, orders, auth…"]
  FEATURES --> SHARED["<b>shared</b><br/>design system, cliente HTTP e utilitários"]
```

- **Uma feature não importa outra.** Quem junta o carrinho com o catálogo é a página, e o lint também garante isso.
- **Cada estado no seu lugar:** dados do servidor no TanStack Query, filtros na URL e estado de interface no Zustand.
- **Respostas validadas:** as respostas da API passam por um schema Zod antes de chegar à tela.

O build de demonstração (`pnpm build:demo`) roda sem servidor: o MSW responde às chamadas da API dentro do próprio navegador.

O caminho completo de um pedido, o modo demo e a infraestrutura estão em [docs/arquitetura.md](docs/arquitetura.md). A estratégia de testes está em [docs/testes.md](docs/testes.md).

## Scripts

| Comando                          | O que faz                                                                    |
| -------------------------------- | ---------------------------------------------------------------------------- |
| `pnpm dev`                       | Loja e API em desenvolvimento (`pnpm dev:web` / `pnpm dev:api` para um lado) |
| `pnpm verify`                    | Formatação, lint, tipos, testes e build: o mesmo que o CI roda               |
| `pnpm test`                      | Testes de unidade e integração do front e da API (precisa do Docker)         |
| `pnpm e2e` / `pnpm e2e:demo`     | Playwright contra a API real / contra o build demo                           |
| `pnpm build` / `pnpm build:demo` | Build de produção / build da demo sem servidor                               |
| `pnpm docker:up` / `docker:down` | Tudo em containers                                                           |
| `pnpm db:up` / `pnpm db:down`    | Sobe / para Postgres, Mailpit e Adminer                                      |
| `pnpm db:migrate`                | Cria e aplica uma migration                                                  |
| `pnpm db:seed` / `pnpm db:reset` | Popula o banco / recria o banco do zero                                      |
| `pnpm db:studio`                 | Abre o Prisma Studio                                                         |

## Mais telas

<img src="docs/imagens/login.jpg" alt="Tela de login, com uma foto de show e uma fala do Johnny" width="100%" />

<img src="docs/imagens/cadastro.jpg" alt="Tela de cadastro sobre a foto de um show" width="100%" />

<img src="docs/imagens/pedido.jpg" alt="Pedido confirmado, com a timeline de status e o resumo da compra" width="100%" />

<img src="docs/imagens/admin.jpg" alt="Lista de instrumentos no painel administrativo" width="100%" />

## Créditos

- Johnny Silverhand, imagens e o universo de Cyberpunk 2077: © CD PROJEKT RED. Uso de fã, sem fins comerciais.
- Músicas da jukebox: vídeos oficiais dos artistas no YouTube, incorporados com `youtube-nocookie.com`. Nenhum áudio é hospedado no projeto.
- Fotos dos instrumentos: usadas apenas para ilustrar o catálogo fictício; as marcas pertencem aos seus donos.

O código está sob a licença [MIT](LICENSE). Ela não cobre as imagens, as marcas e as músicas acima, que pertencem aos seus donos.
