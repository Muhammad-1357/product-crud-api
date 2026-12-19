const express = require("express");
const productRoutes = require("./routes/productRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies.
app.use(express.json());

// Welcome route.
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Product CRUD API is running"
  });
});

// Product routes.
app.use("/api/products", productRoutes);

// Handle unknown routes.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Handle invalid JSON and other errors.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON in request body"
    });
  }

  console.error(err);
  return res.status(500).json({
    success: false,
    message: "An unexpected server error occurred"
  });
});

app.listen(PORT, () => {
  console.log(`Product CRUD API is running on port ${PORT}`);
});
