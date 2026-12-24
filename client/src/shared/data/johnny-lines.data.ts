/**
 * Johnny's lines by context. Text only, written by hand (no audio, no AI) and reviewed
 * against docs/identidade/voz-do-johnny.md. The functional message always comes first in
 * the UI; these lines are the seasoning next to it.
 */
export const JOHNNY_LINES = {
  login: [
    'Bem-vindo de volta, samurai. O palco tava frio sem você.',
    'Entra logo. As cordas não vão se afinar sozinhas.',
    'Login, senha e atitude. Nessa ordem.',
  ],
  signup: [
    'Mais um pra banda. Só não vem com pandeiro.',
    'Cria a conta. Corporação nenhuma vai ver teus dados aqui.',
    'Toda lenda começa com um cadastro chato. A minha também.',
  ],
  forgotPassword: [
    'Da próxima, tenta anotar a senha, pode ser?',
    'Esqueceu a senha? Eu esqueci metade dos anos 2000. Relaxa.',
    'Acontece. Manda o e-mail que a gente resolve.',
  ],
  resetPassword: [
    'Senha nova, vida nova. Escolhe uma que nem a Arasaka adivinhe.',
    'Capricha. "123456" é nome de música ruim, não de senha.',
    'Última chance de escolher algo que você vai lembrar.',
  ],
  notFound: [
    'Acho que o caminho tá errado.',
    'Ou você escreveu errado ou isso nem existe.',
    'Nem eu achei essa página, e olha que eu conheço os becos de Night City.',
  ],
  serverError: [
    'Que droga. Alguma coisa queimou nos bastidores.',
    'O amplificador pifou. Tenta de novo daqui a pouco.',
    'Falha técnica. Não foi culpa sua, pelo menos dessa vez.',
  ],
  emptyCart: [
    'Carrinho vazio. Nem uma palhetinha? Decepcionante.',
    'Nada aqui ainda. Rock não se faz com as mãos vazias.',
    'Carrinho limpo igual palco depois do show. Bora encher.',
  ],
  noResults: [
    'Nada aqui. Nem a Arasaka acharia isso. Tenta outro termo.',
    'Zero resultados. Afrouxa os filtros, samurai.',
    'Procurei em tudo. Muda a busca que eu procuro de novo.',
  ],
  noReviews: [
    'Ninguém avaliou ainda. Compra, toca alto e depois conta pra gente.',
    'Zero avaliações. Ou é joia escondida, ou ninguém teve coragem.',
    'Silêncio total por aqui. Seja o primeiro a fazer barulho.',
  ],
  noOwnReviews: [
    'Nenhuma avaliação? Até crítico de rock tem opinião.',
    'Comprou, tocou, curtiu? Conta pro mundo. Eu não sou teu empresário, mas recomendo.',
    'Zero resenhas. Teus instrumentos merecem mais que silêncio.',
  ],
  outOfStock: [
    'Esgotou. Alguém tocou mais rápido que você.',
    'Acabou o estoque. Avisa o pessoal que tem fila pra lenda.',
    'Sem unidades agora. Paciência também é rock.',
  ],
  orderPlaced: [
    'Fechado. Agora vai lá e acorda os vizinhos.',
    'Pedido feito. Já pode ir aquecendo os dedos.',
    'Negócio fechado. Isso sim é um bom acorde.',
  ],
  paymentPending: [
    'Pagamento pendente. O show só começa quando o Pix cair.',
    'Tá quase. Só falta o dinheiro chegar no caixa.',
    'Aguardando pagamento. Respira, afina a guitarra, espera.',
  ],
  paymentDeclined: [
    'Cartão recusado. O banco não curtiu o solo.',
    'Não passou. Confere os dados e tenta de novo.',
    'Recusado. Banco sempre foi pior que gravadora.',
  ],
  emptyOrders: [
    'Nenhum pedido ainda. Toda turnê começa com o primeiro.',
    'Histórico vazio. Hora de escrever o primeiro capítulo.',
    'Sem pedidos. A guitarra dos sonhos tá te esperando.',
  ],
  featuredPicks: [
    'Esses aqui eu levaria pro palco hoje. Sem pensar duas vezes.',
    'Escolhi a dedo. Literalmente, o de metal.',
    'Não confia em vitrine de corporação. Confia em mim.',
  ],
  footer: [
    'Compra o instrumento. O barulho é por sua conta.',
    'Loja de verdade não tem dono de terno. Essa aqui não tem nem caixa.',
    'Se chegou até o rodapé, já tá na hora de escolher uma guitarra.',
  ],
  adminWelcome: [
    'Bem-vindo aos bastidores. Cuida bem do estoque.',
    'Painel de controle. Usa com sabedoria, não com ganância.',
    'Aqui quem manda é você. Só não vira corporação.',
  ],
} as const satisfies Record<string, readonly string[]>;

export type JohnnyContext = keyof typeof JOHNNY_LINES;
