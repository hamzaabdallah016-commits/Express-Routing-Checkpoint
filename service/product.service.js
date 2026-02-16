const Product = require("../model/product");

const createProductservice = async (data) => {
  const product = new Product(data);
  return await product.save();
};
module.export = {
  createProductservice,
};
