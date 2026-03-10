import { useState, useCallback } from 'react'
import * as api from '../services/api'

/**
 * Centraliza todo o estado e operações sobre pedidos.
 * Os componentes consomem apenas este hook — nunca chamam a API diretamente.
 */
const useOrders = () => {
  const [token,   setToken]   = useState('')
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(false)
  const [toast,   setToast]   = useState(null)  // { message, type: 'success' | 'error' }

  // Exibe uma notificação temporária por 3 segundos
  const notify = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const getToken = useCallback(async () => {
    try {
      const t = await api.fetchToken()
      setToken(t)
      notify('Token gerado com sucesso')
    } catch {
      notify('Falha ao obter token', 'error')
    }
  }, [])

  const loadOrders = useCallback(async (currentToken) => {
    if (!currentToken) return
    setLoading(true)
    try {
      const data = await api.fetchOrders(currentToken)
      setOrders(data)
    } catch {
      notify('Falha ao carregar pedidos', 'error')
    } finally {
      setLoading(false)
    }
  }, [])

  const addOrder = useCallback(async (body) => {
    try {
      await api.createOrder(body, token)
      notify('Pedido criado com sucesso')
      loadOrders(token)
      return true
    } catch (error) {
      const msg = error.response?.data?.error || 'Falha ao criar pedido'
      notify(msg, 'error')
      return false
    }
  }, [token, loadOrders])

  const removeOrder = useCallback(async (orderId) => {
    try {
      await api.deleteOrder(orderId, token)
      // Atualiza a lista localmente sem precisar fazer novo fetch
      setOrders((prev) => prev.filter((o) => o.orderId !== orderId))
      notify('Pedido removido')
    } catch {
      notify('Falha ao remover pedido', 'error')
    }
  }, [token])

  return { token, orders, loading, toast, getToken, loadOrders, addOrder, removeOrder }
}

export default useOrders
