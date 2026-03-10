import { useState } from "react";

const EMPTY = {
  numeroPedido: "",
  valorTotal: "",
  dataCriacao: new Date().toISOString().slice(0, 16),
  idItem: "",
  quantidadeItem: "1",
  valorItem: "",
};

/**
 * Formulário de criação de pedido.
 * Chama onSubmit com o payload formatado conforme esperado pela API.
 * Reseta os campos após criação bem-sucedida.
 */
const OrderForm = ({ onSubmit, disabled }) => {
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);

  // Atualiza um campo específico do formulário sem tocar nos outros
  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async () => {
    setSubmitting(true);

    const payload = {
      numeroPedido: form.numeroPedido,
      valorTotal: Number(form.valorTotal),
      dataCriacao: new Date(form.dataCriacao).toISOString(),
      items: [
        {
          idItem: form.idItem,
          quantidadeItem: Number(form.quantidadeItem),
          valorItem: Number(form.valorItem),
        },
      ],
    };

    const success = await onSubmit(payload);
    if (success) setForm(EMPTY);
    setSubmitting(false);
  };

  return (
    <div className="card">
      <p className="card-title">Novo Pedido</p>

      <div className="field">
        <label>Número do Pedido</label>
        <input
          placeholder="v10089015vdb-01"
          value={form.numeroPedido}
          onChange={set("numeroPedido")}
        />
      </div>
      <div className="field">
        <label>Valor Total</label>
        <input
          type="number"
          placeholder="10000"
          value={form.valorTotal}
          onChange={set("valorTotal")}
        />
      </div>
      <div className="field">
        <label>Data de Criação</label>
        <input
          type="datetime-local"
          value={form.dataCriacao}
          onChange={set("dataCriacao")}
        />
      </div>
      <div className="field">
        <label>id do Item</label>
        <input
          placeholder="2434"
          value={form.idItem}
          onChange={set("idItem")}
        />
      </div>
      <div className="field">
        <label>Quantidade de Itens</label>
        <input
          type="number"
          min="1"
          value={form.quantidadeItem}
          onChange={set("quantidadeItem")}
        />
      </div>
      <div className="field">
        <label>Valor do Item</label>
        <input
          type="number"
          placeholder="1000"
          value={form.valorItem}
          onChange={set("valorItem")}
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={handleSubmit}
        disabled={disabled || submitting}
      >
        {submitting ? "Criando…" : "+ Criar Pedido"}
      </button>
    </div>
  );
};

export default OrderForm;
