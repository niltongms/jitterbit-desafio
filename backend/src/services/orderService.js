const Order = require('../models/Order');
const { toOrderDocument } = require('../utils/orderMapper');
const { NotFoundError }   = require('../utils/errors');

/**
 * Camada de negócio — não conhece Express, req ou res.
 * Cada função recebe dados puros e retorna documentos Mongoose ou lança erros de domínio.
 */

const createOrder = async (body) => {
  const data  = toOrderDocument(body);
  const order = new Order(data);
  return order.save();
};

const getOrderById = async (orderId) => {
  const order = await Order.findOne({ orderId });

  if (!order) throw new NotFoundError('Pedido');

  return order;
};

// Retorna do mais recente para o mais antigo
const listOrders = async () => Order.find().sort({ creationDate: -1 });

const updateOrder = async (orderId, body) => {
  // Ignora o numeroPedido do body — o identificador vem sempre pela URL
  const data = toOrderDocument({ ...body, numeroPedido: orderId });

  const updated = await Order.findOneAndUpdate(
    { orderId },
    data,
    {
      new: true,           // retorna o documento após a atualização
      runValidators: true, // aplica as validações do schema no update
    }
  );

  if (!updated) throw new NotFoundError('Pedido');

  return updated;
};

const deleteOrder = async (orderId) => {
  const deleted = await Order.findOneAndDelete({ orderId });

  if (!deleted) throw new NotFoundError('Pedido');

  return deleted;
};

module.exports = { createOrder, getOrderById, listOrders, updateOrder, deleteOrder };
