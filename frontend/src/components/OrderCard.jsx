// Formatadores reutilizados nos campos monetários e de data
const formatBRL  = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
const formatDate = (d) => new Date(d).toLocaleString('pt-BR')

/**
 * Exibe os dados de um pedido individual com seus itens e ação de remoção.
 */
const OrderCard = ({ order, onDelete }) => (
  <div className="order-card">
    <p className="order-id">{order.orderId}</p>
    <p className="order-value">{formatBRL(order.value)}</p>
    <p className="order-date">{formatDate(order.creationDate)}</p>

    <div className="order-items">
      {order.items.map((item, i) => (
        <div className="order-item" key={i}>
          <span>produto #{item.productId} × {item.quantity}</span>
          <span className="order-item-price">{formatBRL(item.price)}</span>
        </div>
      ))}
    </div>

    <div className="order-actions">
      <button className="btn btn-danger" onClick={() => onDelete(order.orderId)}>
        Remover
      </button>
    </div>
  </div>
)

export default OrderCard
