const Cart = require("../models/cart");

exports.getCart = async (req, res) => {
  const userId = req.user.id;
  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }

  res.json(cart);
};

exports.addToCart = async (req, res) => {
  const userId = req.user.id;
  const product = req.body.product;

  let cart = await Cart.findOne({ userId });
  if (!cart) cart = await Cart.create({ userId, items: [] });

  cart.items.push(product);
  await cart.save();

  res.json(cart);
};

exports.removeFromCart = async (req, res) => {
  const userId = req.user.id;
  const index = req.params.index;

  let cart = await Cart.findOne({ userId });
  if (!cart) return res.status(400).json({ message: "Cart not found" });

  cart.items.splice(index, 1);
  await cart.save();

  res.json(cart);
};