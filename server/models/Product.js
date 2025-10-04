const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String }, // base64 string
  stock: { type: Number, default: 0 } // add stock field
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
