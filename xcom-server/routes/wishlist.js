// routes/wishlist.js
const express = require("express");
const User = require("../models/Users");
const { isAuthenticated } = require("../middleware/authMiddleware");
const router = express.Router();

// GET /api/wishlist - Get the current user's wishlist
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("wishlist");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, items: user.wishlist });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/wishlist/add - Add a product to the wishlist
router.post("/add", isAuthenticated, async (req, res) => {
  const { productId } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
      await user.save();
    }
    await user.populate("wishlist");
    res.status(200).json({ success: true, items: user.wishlist });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/wishlist/remove - Remove a product from the wishlist
router.delete("/remove", isAuthenticated, async (req, res) => {
  const { productId } = req.body;
  try {
    await User.updateOne(
      { _id: req.user.id },
      { $pull: { wishlist: productId } }
    );
    const user = await User.findById(req.user.id).populate("wishlist");
    res.status(200).json({ success: true, items: user.wishlist });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
