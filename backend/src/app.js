require('dotenv').config();

const express      = require('express');
const cors         = require('cors');
const orderRoutes  = require('./routes/orderRoutes');
const authRoutes   = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorHandler');
const setupSwagger = require('./swagger/swagger');

const app = express();

// ── Middlewares globais ──────────────────────────────────────────────────────
app.use(cors());          // permite requisições de origens diferentes (ex: frontend React)
app.use(express.json());  // faz o parse do body JSON automaticamente

// ── Rotas públicas (sem autenticação) ────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/auth', authRoutes);

// ── Rotas protegidas ─────────────────────────────────────────────────────────
app.use('/order', orderRoutes);

// ── Documentação Swagger ─────────────────────────────────────────────────────
setupSwagger(app);

// ── Handler de erros — deve ser o ÚLTIMO middleware registrado ───────────────
app.use(errorHandler);

module.exports = app;
