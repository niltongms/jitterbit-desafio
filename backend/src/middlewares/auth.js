const jwt = require('jsonwebtoken');

/**
 * Middleware de autenticação JWT.
 *
 * Espera o header:  Authorization: Bearer <token>
 *
 * - 401 se o header estiver ausente ou mal formatado
 * - 401 se o token for inválido ou expirado
 * - Caso válido, anexa o payload decodificado em req.user e chama next()
 */
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token      = authHeader?.split(' ')[1]; // extrai a parte após "Bearer "

  if (!token) {
    return res.status(401).json({ error: 'Token de autenticação não fornecido' });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido ou expirado' });
  }
};

module.exports = authenticate;
