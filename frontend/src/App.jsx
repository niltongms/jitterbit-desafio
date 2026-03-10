import useOrders from "./hooks/useOrders";
import OrderForm from "./components/OrderForm";
import OrderCard from "./components/OrderCard";

/**
 * Componente raiz — compõe o layout e conecta o hook aos componentes visuais.
 * Não contém lógica de negócio; tudo está encapsulado em useOrders.
 */
const App = () => {
  const {
    token,
    orders,
    loading,
    toast,
    getToken,
    loadOrders,
    addOrder,
    removeOrder,
  } = useOrders();

  return (
    <div className="app">
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <header className="header">
        <span className="header-logo">⬡ Jitterbit Orders</span>
        <span className="header-sep" />
        <span className="header-badge">Professional Services · API v1.0</span>
      </header>

      <main className="main">
        {/* ── Sidebar: autenticação + formulário ─────────────────────── */}
        <aside className="sidebar">
          <div className="card">
            <p className="card-title">Autenticação </p>
            <button className="btn btn-primary" onClick={getToken}>
              Gerar Token
            </button>
            {token && <div className="token-box">{token.slice(0, 72)}…</div>}
          </div>

          <OrderForm onSubmit={addOrder} disabled={!token} />

          {token && (
            <button
              className="btn btn-ghost"
              style={{ alignSelf: "stretch" }}
              onClick={() => loadOrders(token)}
            >
              ↻ Recarregar Pedidos
            </button>
          )}
        </aside>

        {/* ── Conteúdo: lista de pedidos ──────────────────────────────── */}
        <section className="content">
          <div className="section-header">
            <h2 className="section-title">Pedidos</h2>
            {orders.length > 0 && (
              <span className="count-badge">{orders.length} registros</span>
            )}
          </div>

          {loading && <p className="loading">Carregando pedidos…</p>}

          {!loading && orders.length === 0 && (
            <div className="empty-state">
              <span>□</span>
              <span>Nenhum pedido encontrado.</span>
              <span>Gere o token e clique em "Recarregar Pedidos".</span>
            </div>
          )}

          {!loading && orders.length > 0 && (
            <div className="order-grid">
              {orders.map((order) => (
                <OrderCard
                  key={order.orderId}
                  order={order}
                  onDelete={removeOrder}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* ── Toast de notificação ────────────────────────────────────────── */}
      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </div>
  );
};

export default App;
