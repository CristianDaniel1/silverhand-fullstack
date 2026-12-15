# 🎸 Full-Stack SilverHand

<img
  src="https://i.imgur.com/2fh3q4D.png"
  alt="Página inicial de SilverHand"
  width="800"
/>

**SilverHand** é um e-commerce full-stack especializado em instrumentos de corda — como guitarras e contrabaixos, de 4 a 6 cordas — com um nome inspirado em um personagem do universo Cyberpunk.

> Desenvolvido como projeto final da disciplina de **Programação Web** na Fatec, porém este projeto foi feito com liberdade criativa e foco em boas práticas de desenvolvimento.

---

## ⚙️ Tecnologias Utilizadas

| **Front-End**    | **Back-End**       | **Testes / DevOps** |
| ---------------- | ------------------ | ------------------- |
| React            | Node.js            | Vitest              |
| TypeScript       | Express.js         | Docker              |
| TailwindCSS      | PostgreSQL/Prisma  |                     |
| React Router DOM | JWT (autenticação) |                     |
| TanStack Query   | Zod                |                     |
| Zustand          | Nodemailer         |                     |

---

🧩 Back-end com **autenticação via JWT** e arquitetura baseada em **Clean Architecture + DDD (Domain-Driven Design)**, garantindo separação de responsabilidades, modularidade e escalabilidade.

---

## 🛠️ Como rodar localmente

**Pré-requisitos:** [Node.js](https://nodejs.org) 24 ou superior (o projeto usa a versão do `.nvmrc`), [pnpm](https://pnpm.io) 12 e [Docker](https://www.docker.com) em execução.

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/CristianDaniel1/silverhand-fullstack.git
   cd silverhand-fullstack
   pnpm install
   ```

2. Prepare o ambiente (cria os arquivos `.env`, sobe o Postgres e o Mailpit no Docker, aplica as migrations, cria o banco de testes e popula o banco):

   ```bash
   pnpm setup
   ```

   O comando é idempotente: pode ser executado novamente sem apagar dados.

3. Rode o front-end e a API juntos:

   ```bash
   pnpm dev
   ```

| Serviço                                   | Endereço                                                      |
| ----------------------------------------- | ------------------------------------------------------------- |
| Loja (front-end)                          | [http://localhost:5173](http://localhost:5173)                |
| API                                       | [http://localhost:3000/silverhand/api](http://localhost:3000) |
| Mailpit (e-mails de recuperação de senha) | [http://localhost:8025](http://localhost:8025)                |
| Adminer (banco de dados, opcional)        | `pnpm db:up` e [http://localhost:8080](http://localhost:8080) |

### Variáveis de ambiente

- `.env` (raiz): credenciais e portas dos containers. Modelo em `.env.example`.
- `server/.env`: configuração da API. Modelo em `server/.env.example`. Por padrão, os e-mails vão para o Mailpit; o Cloudinary só é necessário para enviar foto de perfil.
- `server/.env.test`: banco usado pelos testes. Modelo em `server/.env.test.example`.

### Scripts principais

| Comando                          | O que faz                                                            |
| -------------------------------- | -------------------------------------------------------------------- |
| `pnpm dev`                       | Front-end e API em modo de desenvolvimento                           |
| `pnpm dev:web` / `pnpm dev:api`  | Apenas um dos lados                                                  |
| `pnpm verify`                    | Formatação, lint, tipos, testes e build (o mesmo que roda no CI)     |
| `pnpm test`                      | Testes da API (precisa do Docker em execução)                        |
| `pnpm lint` / `pnpm format`      | ESLint / Prettier                                                    |
| `pnpm db:up` / `pnpm db:down`    | Sobe / para os containers (os dados ficam no volume `silverhand-pg`) |
| `pnpm db:migrate`                | Cria e aplica uma nova migration                                     |
| `pnpm db:seed` / `pnpm db:reset` | Popula o banco / recria o banco do zero com o seed                   |
| `pnpm db:studio`                 | Abre o Prisma Studio                                                 |

---

## 🎯 API

A documentação completa (OpenAPI 3.1, gerada a partir das próprias validações) fica em **[http://localhost:3000/docs](http://localhost:3000/docs)** com o projeto rodando. Todas as rotas ficam sob `/api/v1`.

| Recurso      | Principais rotas                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------ |
| Autenticação | `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`, `POST /auth/logout`, `GET /auth/check`            |
| Senha        | `POST /auth/request-password-reset`, `POST /auth/reset-password`                                                   |
| Catálogo     | `GET /instruments` (filtros, busca, ordenação, paginação), `GET /instruments/:idOrSlug`, `GET /instruments/brands` |
| Carrinho     | `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:id`, `DELETE /cart/items/:id`                                 |
| Pedidos      | `GET /orders/quote`, `POST /orders`, `GET /orders/mine`, `POST /orders/:id/cancel`                                 |
| Pagamento    | `POST /orders/:id/payment/pix/confirm`, `POST /orders/:id/payment/card`                                            |
| Admin        | `POST/PUT/DELETE /instruments`, `GET /orders`, `PATCH /orders/:id/status`, `GET /users`, `PATCH /users/:id/role`   |

**Exemplo:** `GET /api/v1/instruments?category=guitarra&sort=price_asc&limit=2`

```json
{
  "items": [
    {
      "id": 3,
      "slug": "guitarra-prs-se-nf3-maple-metallic-orange",
      "name": "Guitarra PRS SE NF3 Maple - Metallic Orange",
      "brand": "PRS",
      "price": 11168.28,
      "stock": 16,
      "category": "GUITARRA",
      "image": "https://res.cloudinary.com/…"
    }
  ],
  "page": 1,
  "limit": 2,
  "total": 12,
  "lastPage": 6,
  "hasNextPage": true,
  "hasPreviousPage": false
}
```

Erros seguem sempre o formato `{ "error": "mensagem", "code": "OUT_OF_STOCK", "details": [...] }`.

### Regras de negócio

- **Estoque:** o carrinho respeita o estoque (máximo de 10 unidades por instrumento) e o pedido reserva as unidades numa transação, então duas compras simultâneas não vendem a mesma última unidade.
- **Preço:** Pix tem 10% de desconto sobre os produtos; frete grátis a partir de R$ 3.000 (abaixo disso, valor fixo por região do CEP); cartão em até 10x sem juros (parcela mínima de R$ 100).
- **Pedido:** `PENDING_PAYMENT` → `PAID` → `SHIPPED` → `DELIVERED`. Pedidos aguardando pagamento podem ser cancelados e pagos podem ser reembolsados; nos dois casos o estoque volta.
- **Pagamento simulado:** nenhum valor real é cobrado. O Pix gera um código fictício e é confirmado pela rota de simulação; no cartão, `4242 4242 4242 4242` é aprovado e `4000 0000 0000 0002` é recusado.
- **Sessão:** token de acesso de 15 minutos e refresh token rotativo de 30 dias em cookies `httpOnly`; reutilizar um refresh token antigo encerra todas as sessões da conta.

### Contas de demonstração

Criadas pelo seed (`pnpm setup` ou `pnpm db:seed`). As demais contas, incluindo as de administrador, estão em `server/src/data/seed/data.ts`.

| Perfil  | E-mail                | Senha    |
| ------- | --------------------- | -------- |
| Cliente | `cris@silverhand.com` | `123456` |

---

## 📸 Imagens Do Projeto

<img
src="https://i.imgur.com/QshcCnL.png"
alt="Detalhes sobre uma guitarra estilosa"
width="800"
/>

<img
src="https://i.imgur.com/yp4u8xq.png"
alt="Página de cadastro de SilverHand"
width="800"
/>
