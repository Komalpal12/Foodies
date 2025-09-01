const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    quantity: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
