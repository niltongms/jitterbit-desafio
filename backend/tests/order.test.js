/**
 * Testes unitários — não precisam de banco rodando.
 * O modelo Mongoose é mockado pelo Jest para isolar a lógica de negócio.
 */

const orderService        = require('../src/services/orderService');
const Order               = require('../src/models/Order');
const { NotFoundError }   = require('../src/utils/errors');
const { toOrderDocument } = require('../src/utils/orderMapper');

jest.mock('../src/models/Order');

// ── Fixtures ─────────────────────────────────────────────────────────────────

const INPUT = {
  numeroPedido: 'v10089015vdb-01',
  valorTotal:   10000,
  dataCriacao:  '2023-07-19T12:24:11.529Z',
  items: [{ idItem: '2434', quantidadeItem: 1, valorItem: 1000 }],
};

const DOC = {
  orderId:      'v10089015vdb-01',
  value:        10000,
  creationDate: new Date('2023-07-19T12:24:11.529Z'),
  items: [{ productId: 2434, quantity: 1, price: 1000 }],
};

// ── orderMapper ───────────────────────────────────────────────────────────────

describe('orderMapper › toOrderDocument', () => {
  it('mapeia numeroPedido → orderId', () => {
    expect(toOrderDocument(INPUT).orderId).toBe('v10089015vdb-01');
  });

  it('mapeia valorTotal → value', () => {
    expect(toOrderDocument(INPUT).value).toBe(10000);
  });

  it('converte dataCriacao para objeto Date', () => {
    expect(toOrderDocument(INPUT).creationDate).toBeInstanceOf(Date);
  });

  it('converte idItem de string para número em productId', () => {
    const { productId } = toOrderDocument(INPUT).items[0];
    expect(productId).toBe(2434);
    expect(typeof productId).toBe('number');
  });

  it('mapeia quantidadeItem → quantity', () => {
    expect(toOrderDocument(INPUT).items[0].quantity).toBe(1);
  });

  it('mapeia valorItem → price', () => {
    expect(toOrderDocument(INPUT).items[0].price).toBe(1000);
  });
});

// ── orderService › createOrder ────────────────────────────────────────────────

describe('orderService › createOrder', () => {
  afterEach(() => jest.clearAllMocks());

  it('chama save() e retorna o documento persistido', async () => {
    const saveMock = jest.fn().mockResolvedValue(DOC);
    Order.mockImplementation(() => ({ save: saveMock }));

    const result = await orderService.createOrder(INPUT);

    expect(saveMock).toHaveBeenCalledTimes(1);
    expect(result.orderId).toBe('v10089015vdb-01');
  });
});

// ── orderService › getOrderById ───────────────────────────────────────────────

describe('orderService › getOrderById', () => {
  afterEach(() => jest.clearAllMocks());

  it('retorna o pedido quando encontrado', async () => {
    Order.findOne = jest.fn().mockResolvedValue(DOC);

    const result = await orderService.getOrderById('v10089015vdb-01');
    expect(result.orderId).toBe('v10089015vdb-01');
  });

  it('lança NotFoundError quando pedido não existe', async () => {
    Order.findOne = jest.fn().mockResolvedValue(null);

    await expect(orderService.getOrderById('inexistente'))
      .rejects.toThrow(NotFoundError);
  });
});

// ── orderService › listOrders ─────────────────────────────────────────────────

describe('orderService › listOrders', () => {
  afterEach(() => jest.clearAllMocks());

  it('retorna um array de pedidos', async () => {
    Order.find = jest.fn().mockReturnValue({
      sort: jest.fn().mockResolvedValue([DOC]),
    });

    const result = await orderService.listOrders();
    expect(Array.isArray(result)).toBe(true);
    expect(result).toHaveLength(1);
  });
});

// ── orderService › updateOrder ────────────────────────────────────────────────

describe('orderService › updateOrder', () => {
  afterEach(() => jest.clearAllMocks());

  it('retorna o documento atualizado', async () => {
    Order.findOneAndUpdate = jest.fn().mockResolvedValue(DOC);

    const result = await orderService.updateOrder('v10089015vdb-01', INPUT);
    expect(result.value).toBe(10000);
  });

  it('lança NotFoundError quando pedido não existe', async () => {
    Order.findOneAndUpdate = jest.fn().mockResolvedValue(null);

    await expect(orderService.updateOrder('inexistente', INPUT))
      .rejects.toThrow(NotFoundError);
  });
});

// ── orderService › deleteOrder ────────────────────────────────────────────────

describe('orderService › deleteOrder', () => {
  afterEach(() => jest.clearAllMocks());

  it('remove e retorna o documento deletado', async () => {
    Order.findOneAndDelete = jest.fn().mockResolvedValue(DOC);

    const result = await orderService.deleteOrder('v10089015vdb-01');
    expect(result.orderId).toBe('v10089015vdb-01');
  });

  it('lança NotFoundError quando pedido não existe', async () => {
    Order.findOneAndDelete = jest.fn().mockResolvedValue(null);

    await expect(orderService.deleteOrder('inexistente'))
      .rejects.toThrow(NotFoundError);
  });
});
