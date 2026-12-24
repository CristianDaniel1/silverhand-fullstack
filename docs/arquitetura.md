# Arquitetura

O repositório é um monorepo pnpm com dois pacotes: `client/` (`@silverhand/web`) e `server/` (`@silverhand/api`). Os scripts da raiz orquestram os dois, e o Docker Compose da raiz sobe a infraestrutura.

## Front-end (`client/src`)

As camadas só dependem das camadas abaixo delas: `app → pages → features → shared`. Regras do ESLint (`no-restricted-imports`, em `eslint.config.js`) impedem os atalhos.

- `app/`: providers (TanStack Query, toasts), router com rotas lazy, loaders e guards, e os layouts (loja, autenticação e admin).
- `pages/`: uma pasta por rota. A página compõe features e não guarda regra de negócio.
- `features/`: `auth`, `catalog`, `cart`, `orders`, `reviews`, `profile`, `admin` e `jukebox`. Cada uma tem a sua `api/` (chamadas e query keys), `components/`, `schemas/`, `interfaces/` e, quando precisa, `hooks/`, `store/` e `data/`. Uma feature não importa outra; quem junta é a página. De fora, só se importa pelos arquivos da raiz da feature (`index.ts`, `forms.ts`).
- `shared/`: design system (`components/ui`), cliente HTTP, `parseResponse`, schemas compartilhados, formatadores, constantes e utilitários de teste. Não conhece nenhuma feature.
- `demo/`: a API falsa do modo demo (veja abaixo). Só importa de `shared`, e nenhuma camada importa dela.

Onde cada estado mora:

- **Dados do servidor:** TanStack Query, com query keys por feature e atualização otimista no carrinho.
- **Filtros e paginação:** na URL (`useSearchParams`), para links compartilháveis e o botão voltar funcionar.
- **Estado de interface:** Zustand (gaveta do carrinho e jukebox, esta persistida).
- **Formulários:** React Hook Form com Zod.

Toda resposta da API passa por `parseResponse` com um schema `zod/mini`. Uma resposta fora do formato vira um `ApiError` (`INVALID_RESPONSE`) em vez de quebrar a tela. O cliente HTTP (axios) converte todo erro no mesmo `ApiError` e renova a sessão com o refresh token quando o token de acesso expira.

## Back-end (`server/src`)

Clean Architecture, com DDD onde há regra de negócio de verdade (carrinho, pedidos, pagamento, avaliações). Catálogo e usuários são CRUD bem tipado.

- `domain/`: entidades (`Cart`, `Order`, `Payment`, `Instrument`, `Review`, `User`), objetos de valor (`Money`, em centavos), serviços de domínio (preço do pedido, máquina de status) e os contratos dos repositórios. Não importa nada de fora; o lint garante.
- `application/`: casos de uso por contexto (`CreateOrder`, `PayOrderWithCard`, `UpdateOrderStatus`, `AddToCart`, `SaveReview`, `RequestPasswordReset`…), DTOs e as portas: `PaymentGateway`, `UnitOfWork`, `Email`, `ResetPasswordEmailTemplate`, `ImageStorage`, `TokenService`, `PasswordHasher`, `ErrorReporter` e `Clock`. Não conhece Express nem Prisma.
- `infrastructure/`: implementações das portas e repositórios (Prisma, JWT, bcrypt, Nodemailer, Cloudinary ou pasta local, e o `FakePaymentGateway`), os mappers entre banco e domínio e o job que cancela pedidos sem pagamento.
- `presentation/`: rotas, controllers finos, validação com Zod (que também gera o OpenAPI de `/docs`), middlewares de autenticação, papéis, rate limit, CSRF por origem e o tratamento central de erros.
- `main/`: o container que instancia e liga tudo, sem framework de injeção.

### Um pedido, do clique ao banco

1. No checkout, `createOrder` (`features/orders/api`) envia `POST /api/v1/orders` com a forma de pagamento e o endereço.
2. O middleware de autenticação identifica o usuário pelo cookie, e o controller valida o corpo com Zod.
3. O caso de uso `CreateOrder` abre uma transação (`UnitOfWork`). Ele trava e lê o carrinho (um envio repetido encontra o carrinho vazio), calcula o preço no domínio (frete, desconto no Pix, parcelas) e baixa o estoque com uma atualização condicional (`stock >= quantidade`). Assim, duas compras não vendem a mesma última unidade. Depois cria o pedido com uma cópia de nome e preço de cada item e esvazia o carrinho.
4. Com cartão, o `PaymentGateway` tenta o pagamento na hora; com Pix, o código é criado na mesma transação e o pedido fica aguardando a confirmação simulada. Toda mudança de status trava o pedido antes de conferir o status atual, e uma cobrança aprovada para um pedido que já foi cancelado é estornada.
5. A resposta volta como DTO, o front valida com o schema do pedido e leva para a página do pedido.

## Modo demo (`client/src/demo`)

O build `pnpm build:demo` (`VITE_APP_MODE=demo`) inicia o MSW antes do React. O service worker intercepta as chamadas a `/api/v1` e responde como a API real, a partir de um banco em memória salvo no `localStorage`. Onde não há service worker (alguns robôs de busca e janelas privadas), a própria página responde às chamadas.

- Os componentes não sabem da demo: usam o mesmo cliente HTTP, as mesmas queries e os mesmos loaders.
- O catálogo vem do seed do servidor (`pnpm demo:seed`).
- As regras (preço, cartões de teste, estoque, status, papéis) espelham as do back-end. A versão oficial continua no servidor.
- O teste de contrato (`demo.contract.test.ts`) passa as respostas da demo pelas mesmas funções e schemas usados contra a API.
- `main.tsx` importa a demo com `import()` condicional, então o build normal não carrega nada dela. O worker do MSW só é emitido no build demo, a partir do pacote instalado.

## Infraestrutura

- **Docker Compose:** Postgres 17, Mailpit e Adminer para o desenvolvimento. O perfil `full` (`pnpm docker:up`) adiciona a API e a loja (nginx), com um banco próprio.
- **CI (GitHub Actions):** um job roda `pnpm verify` (formatação, lint, tipos, testes e build), outro roda os dois e2e do Playwright e um terceiro constrói as imagens Docker.
- **Qualidade:** Prettier, ESLint com as fronteiras de camadas, Husky com lint-staged e commitlint (Conventional Commits).
