# Testes

`pnpm verify` roda tudo o que não precisa de navegador: formatação, lint, tipos, testes de unidade e integração e o build com o orçamento de tamanho. Os e2e rodam à parte. O CI roda os dois.

## API (`server/tests`, Vitest + Supertest)

- **Domínio** (`tests/domain`): `Money`, carrinho, pedido (máquina de status), cálculo de preço e avaliação (nota válida e nome exibido). Sem banco.
- **HTTP** (`tests/http`): cada rota de verdade contra um Postgres de teste (`silverhand_test`, criado pelo `pnpm setup`), com o banco limpo entre os testes. Cobre auth e sessão, catálogo, carrinho, pedidos e pagamento, avaliações (só quem comprou, uma por cliente e a média do instrumento), usuários, admin e CSRF por origem. Inclui os casos de segurança: ninguém age sobre recurso alheio nem promove a si mesmo.
- O script `test` aplica as migrations no banco de teste antes da suíte.

```bash
pnpm --filter @silverhand/api test
```

## Front-end (`client/src`, Vitest + Testing Library + MSW)

- **Componentes e hooks:** testes ao lado do arquivo testado (`*.test.tsx`). A rede é simulada com MSW (`shared/testing/msw`).
- **Contraste:** um script (`client/scripts/check-contrast.ts`) confere os pares de cores do tema contra o WCAG AA e falha se algum ficar abaixo do mínimo.
- **Demo:** regras de preço e cartão, o banco no `localStorage` (inclusive cheio ou bloqueado) e fluxos pelos handlers.
- **Contrato da demo** (`src/demo/demo.contract.test.ts`): chama as funções de API reais do front contra os handlers da demo. Assim, as respostas passam pelos mesmos schemas usados contra a API, e se a demo sair do formato, o teste falha.

```bash
pnpm --filter @silverhand/web test
pnpm --filter @silverhand/web test:coverage
```

## E2E (Playwright)

- `pnpm e2e` (`client/e2e`): sobe a API e a loja contra um banco isolado (`silverhand_e2e`). Cobre:
  - a compra completa com Pix, terminando com a avaliação do instrumento comprado e a lista de avaliações no perfil;
  - o admin criando um instrumento e mudando o status de um pedido;
  - acessibilidade com axe nas páginas principais.
- `pnpm e2e:demo` (`client/e2e-demo`): gera o build demo e o serve como arquivos estáticos, sem API. Cobre:
  - a compra com Pix, com o pedido continuando lá depois de recarregar a página, e a avaliação do instrumento;
  - o painel admin;
  - sair, entrar pelo atalho e resetar;
  - cartão recusado;
  - um recarregamento forçado, que pula o service worker;
  - a loja funcionando sem service worker.

O relatório HTML fica em `client/playwright-report` (e `playwright-report-demo`). No CI, ele é anexado quando um teste falha.
