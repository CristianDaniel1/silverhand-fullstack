# SilverHand

**A loja de guitarras que o Johnny Silverhand abriria se tivesse largado o Samurai.**

SilverHand é um e-commerce full-stack de instrumentos de corda (guitarras, contrabaixos e violões). Tem catálogo com filtros na URL, carrinho, checkout com Pix e cartão simulados, acompanhamento de pedidos e painel administrativo. A personalidade vem da voz do Johnny: falas curtas, em texto, espalhadas pelos estados da loja.

**Demo online:** _link em breve_. A demo roda só no navegador, sem servidor, já logada numa conta de administrador. Mais detalhes em [Demo x versão completa](#demo-x-versão-completa).

> Projeto de fã, acadêmico e sem fins comerciais. Nasceu como projeto final da disciplina de Programação Web na Fatec. Johnny Silverhand e Cyberpunk 2077 pertencem à CD PROJEKT RED. Nenhum produto é vendido e nenhum pagamento é cobrado.

<img src="docs/imagens/home.jpg" alt="Página inicial do SilverHand, com o Johnny no hero" width="800" />

## Telas

| Catálogo                                                                | Produto                                                                  |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| <img src="docs/imagens/catalogo.jpg" alt="Catálogo de guitarras" />     | <img src="docs/imagens/produto.jpg" alt="Página de uma guitarra" />      |
| **Checkout**                                                            | **Pedido**                                                               |
| <img src="docs/imagens/checkout.jpg" alt="Revisão do pedido com Pix" /> | <img src="docs/imagens/pedido.jpg" alt="Pedido confirmado e timeline" /> |
| **Admin**                                                               | **Celular**                                                              |
| <img src="docs/imagens/admin.jpg" alt="Visão geral do painel admin" />  | <img src="docs/imagens/mobile.jpg" alt="Home no celular" width="240" />  |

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

### Contas do seed

| Perfil        | E-mail                   | Senha             |
| ------------- | ------------------------ | ----------------- |
| Cliente       | `cris@silverhand.com`    | `123456`          |
| Administrador | `ana.carolina@email.com` | `SenhaSegura123!` |

As outras contas estão em `server/src/data/seed/data.ts`.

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

## Demo x versão completa

|                      | Versão completa (local)   | Demo (online)                                      |
| -------------------- | ------------------------- | -------------------------------------------------- |
| Servidor             | API Express + PostgreSQL  | Nenhum: o MSW responde à API dentro do navegador   |
| Dados                | Banco de dados            | `localStorage` do navegador ("Resetar demo" limpa) |
| Conta                | Cadastro e login          | Conta admin "Fã do Johnny", já logada              |
| Recuperação de senha | E-mail com link (Mailpit) | O link aparece na própria tela                     |
| Fotos enviadas       | Cloudinary ou pasta local | Reduzidas para WebP e guardadas no navegador       |
| Regras de negócio    | Oficiais, no back-end     | Espelhadas nos handlers, com testes de contrato    |

A demo é gerada com `pnpm build:demo`. O código dela fica em `client/src/demo` e entra só nesse build. O build normal não carrega nada dela.

## Regras de negócio

- **Estoque:** o carrinho respeita o estoque (até 10 unidades por instrumento). O pedido reserva as unidades numa transação, então duas compras simultâneas nunca vendem a mesma última unidade. Enviar o checkout duas vezes cria um pedido só.
- **Preço:** 10% de desconto no Pix; frete grátis a partir de R$ 3.000 (abaixo disso, valor por região do CEP); cartão em até 10x sem juros, com parcela mínima de R$ 100. Os valores são calculados em centavos no domínio.
- **Avaliação:** só avalia quem tem um pedido pago, enviado ou entregue com o instrumento; cada cliente tem uma avaliação por instrumento (enviar de novo edita). A média e a contagem ficam guardadas no instrumento e são recalculadas na mesma transação que grava a avaliação.
- **Pedido:** `PENDING_PAYMENT` → `PAID` → `SHIPPED` → `DELIVERED`. Pedidos aguardando pagamento podem ser cancelados e os pagos podem ser reembolsados; nos dois casos o estoque volta. Um pedido sem pagamento é cancelado sozinho depois de 24 horas.
- **Pagamento simulado:** o Pix gera um código fictício confirmado por uma rota de simulação. No cartão, `4242 4242 4242 4242` é aprovado e `4000 0000 0000 0002` é recusado.
- **Sessão:** token de acesso de 15 minutos e refresh token rotativo de 30 dias em cookies `httpOnly`. Reutilizar um refresh token antigo encerra todas as sessões da conta.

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

```mermaid
flowchart LR
  subgraph Navegador
    UI[React: app → pages → features → shared]
    MSW[Modo demo: MSW + localStorage]
  end
  UI -- HTTP /api/v1 --> API[Express: presentation]
  UI -. build demo .-> MSW
  API --> APP[application: casos de uso e portas]
  APP --> DOM[domain: entidades e regras]
  APP --> INFRA[infrastructure: Prisma, JWT, e-mail, imagens, pagamento falso]
  INFRA --> DB[(PostgreSQL)]
```

- **Front-end:** organizado por features (`app → pages → features → shared`), com as fronteiras garantidas por regras de lint. O estado do servidor fica no TanStack Query, os filtros na URL e o estado de interface no Zustand. As respostas da API são validadas com Zod.
- **Back-end:** Clean Architecture com DDD onde há regra de negócio de verdade (carrinho, pedidos e pagamento). O domínio não depende de nada, e a aplicação conversa com o mundo por portas (e-mail, imagens, pagamento, tokens, transações).

Mais detalhes em [docs/arquitetura.md](docs/arquitetura.md) e [docs/testes.md](docs/testes.md).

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

## Deploy da demo (Vercel)

1. Crie um projeto na Vercel a partir do repositório, com **Root Directory** `client`. O resto vem do `client/vercel.json` (build `pnpm build:demo`, saída `dist`, fallback de SPA e cabeçalhos de cache).
2. Em **Environment Variables**, defina:
   - `ENABLE_EXPERIMENTAL_COREPACK=1`, para a Vercel usar o pnpm fixado no `package.json`;
   - `VITE_SITE_URL` com o endereço final (por exemplo `https://seu-projeto.vercel.app`), para gerar o `sitemap.xml` e os links canônicos.
3. Faça o deploy. Depois de mudar `VITE_SITE_URL`, publique de novo, porque o valor entra no build.

## Créditos

- Johnny Silverhand, imagens e o universo de Cyberpunk 2077: © CD PROJEKT RED. Uso de fã, sem fins comerciais. A origem das imagens está em [docs/identidade/imagens.md](docs/identidade/imagens.md).
- Músicas da jukebox: vídeos oficiais dos artistas no YouTube, incorporados com `youtube-nocookie.com`. Nenhum áudio é hospedado no projeto.
- Fotos dos instrumentos: usadas apenas para ilustrar o catálogo fictício; as marcas pertencem aos seus donos.

O código está sob a licença [MIT](LICENSE). Ela não cobre as imagens, as marcas e as músicas acima, que pertencem aos seus donos.

Feito por [Cristian Daniel](https://github.com/CristianDaniel1).
