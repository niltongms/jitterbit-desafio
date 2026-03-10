/**
 * Transforma o payload recebido pela API (campos em PT-BR)
 * para o formato interno persistido no banco (campos em EN).
 *
 * Isolar essa lógica aqui garante que:
 *  - o service não conhece o formato de entrada do cliente;
 *  - a transformação é testável de forma independente;
 *  - uma mudança no contrato externo afeta apenas este arquivo.
 *
 * Entrada:
 *   { numeroPedido, valorTotal, dataCriacao, items: [{ idItem, quantidadeItem, valorItem }] }
 *
 * Saída:
 *   { orderId, value, creationDate, items: [{ productId, quantity, price }] }
 */
const toOrderDocument = (body) => ({
  orderId:      body.numeroPedido,
  value:        body.valorTotal,
  creationDate: new Date(body.dataCriacao),
  items: body.items.map((item) => ({
    productId: Number(item.idItem),   // idItem chega como string, banco espera número
    quantity:  item.quantidadeItem,
    price:     item.valorItem,
  })),
});

module.exports = { toOrderDocument };
