/**
 * Erros de domínio com statusCode HTTP embutido.
 * O middleware errorHandler lê essa propriedade para montar a resposta correta
 * sem precisar de condicionais espalhadas pelo código.
 */

class NotFoundError extends Error {
  constructor(resource = 'Recurso') {
    super(`${resource} não encontrado`);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.statusCode = 400;
  }
}

module.exports = { NotFoundError, ValidationError };
