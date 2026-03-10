const app       = require('./app');
const connectDB = require('./config/database');

const PORT = process.env.PORT || 3000;

/**
 * Ponto de entrada da aplicação.
 * Conecta ao banco antes de abrir o servidor para garantir
 * que nenhuma requisição chegue sem banco disponível.
 */
const start = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`[API] http://localhost:${PORT}`);
    console.log(`[API] Swagger: http://localhost:${PORT}/api-docs`);
  });
};

// Captura falhas na inicialização (ex: Mongo indisponível) e encerra o processo
start().catch((error) => {
  console.error('[FATAL]', error.message);
  process.exit(1);
});
