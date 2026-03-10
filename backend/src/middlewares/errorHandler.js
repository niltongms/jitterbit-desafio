/**
 * Middleware centralizado de tratamento de erros.
 *
 * Captura qualquer erro repassado via next(error) em rotas e controllers.
 * Lê error.statusCode quando disponível (erros de domínio como NotFoundError),
 * caso contrário assume 500 (erro interno inesperado).
 *
 * O parâmetro `next` é obrigatório na assinatura para o Express reconhecer
 * este middleware como handler de erro (exige exatamente 4 parâmetros).
 */
const errorHandler = (error, _req, res, _next) => {

  // Chave duplicada no MongoDB (ex: orderId já cadastrado)
  if (error.code === 11000) {
    return res.status(409).json({ error: 'Pedido com este número já existe' });
  }

  const statusCode = error.statusCode || 500;
  const message    = error.message    || 'Erro interno do servidor';

  // Em desenvolvimento, expõe a stack trace para facilitar o debug
  const body = {
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  };

  res.status(statusCode).json(body);
};

module.exports = errorHandler;
