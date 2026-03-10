const orderService = require('../services/orderService');

/**
 * Camada HTTP — responsável apenas por:
 *   1. extrair dados da requisição (params, body)
 *   2. chamar o service correspondente
 *   3. responder com o status HTTP correto
 *
 * Erros são repassados ao middleware errorHandler via next(error).
 */

const create = async (req, res, next) => {
  try {
    const order = await orderService.createOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const order = await orderService.getOrderById(req.params.orderId);
    res.json(order);
  } catch (error) {
    next(error);
  }
};

const list = async (req, res, next) => {
  try {
    const orders = await orderService.listOrders();
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const order = await orderService.updateOrder(req.params.orderId, req.body);
    res.json(order);
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    await orderService.deleteOrder(req.params.orderId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = { create, getById, list, update, remove };
