const mongoose = require('mongoose');

const productInsertSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    photo: {
      type: String,
      required: true,
    },
  },
  {
    createdAt: { type: Date, default: Date.now }, 
  }
);

const Product = mongoose.model('ProductInsert', productInsertSchema);

module.exports = Product;