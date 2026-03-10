const jwt = require("jsonwebtoken");

/**
 * Gera um token JWT válido por 24h.
 * Em produção este endpoint exigiria validação de credenciais (e-mail + senha).
 * Para fins deste teste, qualquer chamada a POST /auth/token retorna um token válido.
 */
const generateToken = (_req, res) => {
  const payload = { service: "jitterbit-orders" };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "24h" });

  res.json({ token });
};

module.exports = { generateToken };
