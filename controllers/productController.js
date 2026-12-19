const { randomUUID } = require("crypto");

// In-memory storage. Products reset whenever the server restarts.
let products = [];

// Create a product.
const createProduct = (req, res) => {
  const { name, description, price } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    price === undefined ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide a name, description, and a valid non-negative numeric price."
    });
  }

  const newProduct = {
    id: randomUUID(),
    name: name.trim(),
    description: description.trim(),
    price
  };

  products.push(newProduct);

  return res.status(201).json({
    success: true,
    message: "Product created successfully",
    data: newProduct
  });
};

// Get all products.
const getAllProducts = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Products retrieved successfully",
    count: products.length,
    data: products
  });
};

// Get one product by ID.
const getProductById = (req, res) => {
  const product = products.find((item) => item.id === req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product retrieved successfully",
    data: product
  });
};

// Update a product.
const updateProduct = (req, res) => {
  const product = products.find((item) => item.id === req.params.id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  const { name, description, price } = req.body;

  if (name === undefined && description === undefined && price === undefined) {
    return res.status(400).json({
      success: false,
      message: "Provide at least one field to update: name, description, or price."
    });
  }

  if (name !== undefined && (typeof name !== "string" || !name.trim())) {
    return res.status(400).json({
      success: false,
      message: "Name must be a non-empty string."
    });
  }

  if (
    description !== undefined &&
    (typeof description !== "string" || !description.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: "Description must be a non-empty string."
    });
  }

  if (
    price !== undefined &&
    (typeof price !== "number" || !Number.isFinite(price) || price < 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Price must be a valid non-negative number."
    });
  }

  if (name !== undefined) product.name = name.trim();
  if (description !== undefined) product.description = description.trim();
  if (price !== undefined) product.price = price;

  return res.status(200).json({
    success: true,
    message: "Product updated successfully",
    data: product
  });
};

// Delete a product.
const deleteProduct = (req, res) => {
  const productIndex = products.findIndex((item) => item.id === req.params.id);

  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];

  return res.status(200).json({
    success: true,
    message: "Product deleted successfully",
    data: deletedProduct
  });
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
};
