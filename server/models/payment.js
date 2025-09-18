


const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  items: [
    {
      productname: String,
      price: Number,
      productimage: String,
      qnty: Number,
    },
  ],
  amount: Number, 
  status: { type: String, default: "pending" }, 
  paymentId: String, 

 
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerAddress: { type: String, required: true },

  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.models.Order || mongoose.model("Order", orderSchema);