const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi    = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title:       'Jitterbit Orders API',
      version:     '1.0.0',
      description: 'API REST para gerenciamento de pedidos — Jitterbit Professional Services',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Desenvolvimento local' },
    ],
    components: {
      securitySchemes: {
        // JWT: obtenha o token em POST /auth/token e cole aqui no formato "Bearer <token>"
        bearerAuth: {
          type:         'http',
          scheme:       'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        // Payload que o cliente envia (campos em PT-BR)
        OrderInput: {
          type:     'object',
          required: ['numeroPedido', 'valorTotal', 'dataCriacao', 'items'],
          properties: {
            numeroPedido: { type: 'string',  example: 'v10089015vdb-01' },
            valorTotal:   { type: 'number',  example: 10000 },
            dataCriacao:  { type: 'string',  format: 'date-time', example: '2023-07-19T12:24:11.529Z' },
            items: {
              type: 'array',
              items: {
                type:     'object',
                required: ['idItem', 'quantidadeItem', 'valorItem'],
                properties: {
                  idItem:         { type: 'string', example: '2434' },
                  quantidadeItem: { type: 'number', example: 1 },
                  valorItem:      { type: 'number', example: 1000 },
                },
              },
            },
          },
        },
        // Documento retornado após mapeamento e persistência (campos em EN)
        OrderDocument: {
          type: 'object',
          properties: {
            _id:          { type: 'string' },
            orderId:      { type: 'string',  example: 'v10089015vdb-01' },
            value:        { type: 'number',  example: 10000 },
            creationDate: { type: 'string',  format: 'date-time' },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  productId: { type: 'number', example: 2434 },
                  quantity:  { type: 'number', example: 1 },
                  price:     { type: 'number', example: 1000 },
                },
              },
            },
          },
        },
      },
    },
  },
  // Arquivos onde o swagger-jsdoc vai procurar as anotações @swagger
  apis: ['./src/routes/*.js'],
};

/**
 * Registra o Swagger UI em /api-docs da aplicação Express.
 */
const setupSwagger = (app) => {
  const spec = swaggerJsdoc(options);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec, { explorer: true }));
};

module.exports = setupSwagger;
