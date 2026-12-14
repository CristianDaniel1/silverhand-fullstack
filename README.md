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
| React            | Node.js            | Jest                |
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

## 🎯 Endpoints de Instrumentos (Exemplos)

### ✅ GET `/silverhand/api/instruments`

Retorna todos os instrumentos, com filtros opcionais por categoria, número de cordas e paginação.

**Exemplo de Requisição:**

```
GET http://localhost:3000/silverhand/api/instruments?category=contrabaixo&page=1&stringNum=6
```

**Resposta:**

```json
{
  "page": 1,
  "limit": 10,
  "total": 32,
  "lastPage": 4,
  "hasNextPage": true,
  "hasPreviousPage": false,
  "instruments": [
    {
      "id": 206,
      "name": "Contrabaixo Squier Jazz Bass Classic Vibe 70s - Natural",
      "price": 5661,
      "stringNum": 4,
      "quant": 22,
      "category": "CONTRABAIXO",
      "image": "https://res.cloudinary.com/dlqnorek4/image/upload/v1750126389/Contrabaixo_Squier_Jazz_Bass_Classic_Vibe_70s_-_Natural_lxgrcm.webp"
    }
  ]
}
```

---

### ✅ GET `/silverhand/api/instruments/:id`

Retorna um instrumento específico pelo ID.

**Exemplo de Requisição:**

```
GET http://localhost:3000/silverhand/api/instruments/206
```

**Resposta:**

```json
{
  "id": 206,
  "name": "Contrabaixo Squier Jazz Bass Classic Vibe 70s - Natural",
  "price": 5661,
  "stringNum": 4,
  "quant": 22,
  "category": "CONTRABAIXO",
  "image": "https://res.cloudinary.com/dlqnorek4/image/upload/v1750126389/Contrabaixo_Squier_Jazz_Bass_Classic_Vibe_70s_-_Natural_lxgrcm.webp"
}
```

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
