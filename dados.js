// ============================================================
//  CONFIGURAÇÃO DA RIFA — edite aqui
//  Depois de editar, salve e faça commit que o site atualiza.
// ============================================================

const RIFA = {
  // Título que aparece no topo do site
  titulo: "Rifa GB",

  // Prêmio da rifa
  premio: "R$ 2.000,00 no Pix",

  // Preço de cada número, em reais
  preco: 10,

  // Data do sorteio
  dataSorteio: "31/12/2026",

  // WhatsApp para reservas, com DDI e DDD, só números
  whatsapp: "5573998265878",

  // Chave Pix para pagamento (aparece com botão de copiar)
  chavePix: "73998265878",

  // Nome do titular da chave Pix (aparece no site)
  nomePix: "Gabriel Oliveira Alves",

  // Total de números da rifa
  totalNumeros: 500,

  // ----------------------------------------------------------
  //  NÚMEROS RESERVADOS E PAGOS
  //  Quando alguém reservar, adicione o número em "reservados".
  //  Quando pagar, mova para "pagos".
  //  Ex.: reservados: [7, 42, 108], pagos: [1, 2, 3]
  // ----------------------------------------------------------
  reservados: [],
  pagos: [],
};
