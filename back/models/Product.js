const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  imageUrl: String,
  category: {
    type: String,
    enum: ['Dresses', 'Accessories', 'Jeans','Coats','Tops'],
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);