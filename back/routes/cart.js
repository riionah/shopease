const express = require("express");
const router = express.Router();
const { protect } = require("../middlewareauth.js/auth");
const {
  getCart,
  addToCart,
  removeFromCart,
} = require("../controllers/cart");

router.get("/", protect, getCart);
router.post("/", protect, addToCart);
router.delete("/:index", protect, removeFromCart);

module.exports = router;