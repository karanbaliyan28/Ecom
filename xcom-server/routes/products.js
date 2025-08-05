// routes/products.js
const express = require("express");
const Product = require("../models/Products");
const { isAuthenticated, isAdmin } = require("../middleware/authMiddleware");
const router = express.Router();

// GET /api/products - Get all products (Public)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// POST /api/products - Add a new product (Admin Only)
router.post("/", [isAuthenticated, isAdmin], async (req, res) => {
  const { name, imgUrl, category, price, availability } = req.body;
  try {
    const newProduct = new Product({
      name,
      imgUrl,
      category,
      price,
      availability,
    });
    const product = await newProduct.save();
    res.json(product);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});
router.put("/:id", [isAuthenticated, isAdmin], async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body }, // Update with the fields passed in the request body
      { new: true } // Return the updated document
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// DELETE /api/products/:id - Delete a product (Admin Only)
router.delete("/:id", [isAuthenticated, isAdmin], async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product removed successfully" });
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
