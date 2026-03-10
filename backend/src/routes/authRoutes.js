const { Router }      = require('express');
const authController  = require('../controllers/authController');

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Autenticação via JWT
 */

/**
 * @swagger
 * /auth/token:
 *   post:
 *     summary: Gera um token JWT para uso nas rotas protegidas
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Token gerado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 */
router.post('/token', authController.generateToken);

module.exports = router;
