const mongoose = require('mongoose');

// Sub-documento de item — reutilizável e com validação própria
const itemSchema = new mongoose.Schema(
  {
    productId: { type: Number, required: true },
    quantity:  { type: Number, required: true, min: 1 },
    price:     { type: Number, required: true, min: 0 },
  },
  { _id: true }
);

const orderSchema = new mongoose.Schema(
  {
    orderId:      { type: String, required: true, unique: true, trim: true },
    value:        { type: Number, required: true, min: 0 },
    creationDate: { type: Date,   required: true },
    items:        { type: [itemSchema], required: true },
  },
  {
    timestamps: true,   // adiciona createdAt e updatedAt automaticamente
    versionKey: false,  // remove o campo __v do retorno
  }
);

module.exports = mongoose.model('Order', orderSchema);
