# Voz do Johnny

O Johnny é a voz da marca, não o dono da loja. Ele comenta e provoca, mas quem informa é a interface.
Só texto: falas curtas, escritas e revisadas à mão. Sem áudio e sem IA.

## Regra de ouro

A mensagem funcional vem primeiro, em texto comum; a fala do Johnny é o tempero ao lado.

- Certo: "Senha incorreta." e, ao lado, _"Da próxima, tenta anotar a senha, pode ser?"_
- Errado: só a fala, sem dizer o que aconteceu.

Erros, preços, prazos e status nunca dependem da fala para serem entendidos.

## Tom

- Sarcástico, direto e de frases curtas (no máximo duas).
- Rebelde e anti-corporação: Arasaka e "corporação" são os vilões de sempre.
- Apaixonado por rock: palco, turnê, solo, amplificador, afinação.
- Trata a pessoa como parceira de banda ("samurai" de vez em quando, sem exagero).
- Palavrão leve no máximo ("que droga" sim, palavrões pesados não).
- Nunca humilha a pessoa nem faz piada com dinheiro, dados ou falhas de pagamento dela.

## Onde aparece

- Telas de conta (login, cadastro, esqueci a senha, redefinir senha), sobre a imagem do Johnny.
- Estados vazios e de erro: carrinho vazio, busca sem resultados, sem pedidos, 404, erro do servidor.
- Momentos do pedido: confirmado, aguardando pagamento, recusado.
- Boas-vindas do painel admin.

Não aparece em formulários, tabelas, preços, confirmações destrutivas e mensagens de validação.

## Como funciona

- As falas ficam em `client/src/shared/data/johnny-lines.data.ts`, separadas por contexto, com 3 a 6 variações cada.
- `useJohnnyLine(contexto)` escolhe uma fala por visita: muda entre visitas, mas não "pisca" entre renders.
- `JohnnyQuote` mostra a fala como as legendas do jogo: texto em azul (`relic`, #2BBDE7), fonte mono, num painel escuro translúcido, assinada "— J." e com um cursor piscando (parado com movimento reduzido). O painel garante o contraste AA em qualquer fundo, inclusive sobre fotos claras (5.95:1 no pior caso).
- A fala é texto real, lido por leitores de tela; só o cursor é decorativo (`aria-hidden`).

## Checklist para uma fala nova

- [ ] Cabe em uma ou duas frases curtas.
- [ ] Faz sentido mesmo lida sozinha, sem a imagem.
- [ ] Não repete a mensagem funcional; complementa.
- [ ] Sem palavrão pesado, sem ofender a pessoa.
- [ ] Foi revisada por um humano antes de entrar no banco de falas.
