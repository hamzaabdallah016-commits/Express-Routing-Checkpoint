const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  instock: {
    type: Boolean,
    default: true,
  },
});
const product = mongoose.model("product", productSchema);
module.exports = product;
