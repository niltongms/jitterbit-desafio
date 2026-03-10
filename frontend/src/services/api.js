import axios from 'axios'

// Lê a URL base do .env — Vite expõe apenas variáveis prefixadas com VITE_
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

// Instância compartilhada para todas as chamadas à API
const api = axios.create({ baseURL: BASE_URL })

// Monta o header de autenticação para rotas protegidas
const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
})

export const fetchToken    = ()                       => api.post('/auth/token').then((r) => r.data.token)
export const fetchOrders   = (token)                  => api.get('/order/list', authHeader(token)).then((r) => r.data)
export const createOrder   = (body, token)            => api.post('/order', body, authHeader(token)).then((r) => r.data)
export const updateOrder   = (orderId, body, token)   => api.put(`/order/${orderId}`, body, authHeader(token)).then((r) => r.data)
export const deleteOrder   = (orderId, token)         => api.delete(`/order/${orderId}`, authHeader(token))
