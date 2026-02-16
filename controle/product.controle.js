const { createProductservice } = require("../service/product.service");

const createProductController = async (req, res) => {
  try {
    const data = req.body;
    const newProduct = await createProductservice(data);
    res.status(201).json(newProduct);
  } catch (error) {
    res
      .status(500)
      .json({ errer: `failed to create porduct:${error.message}` });
  }
};
module.exports = {
  createProductController,
};
