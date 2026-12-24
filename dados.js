// ============================================================
//  CONFIGURAÇÃO DA RIFA — edite aqui
//  Depois de editar, salve e faça commit que o site atualiza.
// ============================================================

const RIFA = {
  // Título que aparece no topo do site
  titulo: "Rifa GB",

  // Prêmio da rifa (ex.: "iPhone 15 Pro Max 256GB")
  premio: "Prêmio a definir",

  // Preço de cada número, em reais (ex.: 10 ou 9.99)
  preco: 10,

  // Data do sorteio (texto livre, ex.: "31/01/2027 às 20h")
  dataSorteio: "Data a definir",

  // Seu WhatsApp com DDI e DDD, só números (ex.: "5573999999999")
  // É para esse número que as reservas são enviadas.
  whatsapp: "",

  // Chave Pix para pagamento (aparece com botão de copiar)
  chavePix: "",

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
