// routes/cart.js
const express = require("express");
const User = require("../models/Users");
const { isAuthenticated } = require("../middleware/authMiddleware");
const router = express.Router();

// GET /cart - Get the current user's cart
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("cart.productId");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, items: user.cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /cart/add - Add a product to the cart
router.post("/add", isAuthenticated, async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  try {
    const user = await User.findById(req.user.id);
    const cartItemIndex = user.cart.findIndex(
      (item) => item.productId.toString() === productId
    );

    if (cartItemIndex > -1) {
      user.cart[cartItemIndex].quantity += quantity;
    } else {
      user.cart.push({ productId, quantity });
    }

    await user.save();
    await user.populate("cart.productId");
    res.status(200).json({ success: true, items: user.cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /cart/update - Update item quantity
router.put("/update", isAuthenticated, async (req, res) => {
  const { productId, quantity } = req.body;
  try {
    const user = await User.findById(req.user.id);
    const cartItem = user.cart.find(
      (item) => item.productId.toString() === productId
    );

    if (cartItem) {
      cartItem.quantity = quantity;
      await user.save();
    } else {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    await user.populate("cart.productId");
    res.status(200).json({ success: true, items: user.cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /cart/remove - Remove an item from the cart
router.delete("/remove", isAuthenticated, async (req, res) => {
  const { productId } = req.body;
  try {
    await User.updateOne(
      { _id: req.user.id },
      { $pull: { cart: { productId: productId } } }
    );

    const user = await User.findById(req.user.id).populate("cart.productId");
    res.status(200).json({ success: true, items: user.cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /cart/clear - Clear the entire cart
router.delete("/clear", isAuthenticated, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.cart = [];
    await user.save();
    res.status(200).json({ success: true, items: user.cart });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
