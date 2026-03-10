const mongoose = require('mongoose');

/**
 * Abre a conexão com o MongoDB.
 * Lança erro se MONGO_URI não estiver definida ou se a conexão falhar,
 * impedindo que a API suba sem banco disponível.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('Variável de ambiente MONGO_URI não definida');
  }

  await mongoose.connect(uri);

  console.log(`[DB] Conectado: ${mongoose.connection.host}`);
};

module.exports = connectDB;
