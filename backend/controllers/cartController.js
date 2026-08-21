const Cart = require("../models/cartModel");
const Product = require("../models/productModel");
const { getCartWithTotals } = require("../services/cartService");

const buildResponse = async (userId) => {
  const { cart, totals } = await getCartWithTotals(userId);
  return { cart, totals };
};

// @route POST /api/cart/addToCart
const addToCart = async (req, res, next) => {
  try {
    const { product_id, quantity } = req.body;
    const qty = Number(quantity) || 1;

    if (qty < 1) {
      return res.status(400).json({ success: false, message: "Quantity must be at least 1" });
    }

    const product = await Product.findById(product_id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    if (!product.isAvailable) {
      return res.status(400).json({ success: false, message: "Product is not available" });
    }

    // Atomically fetch-or-create the user's cart. Using findOne + create
    // separately left a window where two near-simultaneous requests for
    // the same user could both see "no cart" and both try to create one,
    // which throws a duplicate-key error because user_id is unique.
    // upsert makes this a single atomic operation instead.
    // let cart = await Cart.findOneAndUpdate(
    //   { user_id: req.user._id },
    //   { $setOnInsert: { user_id: req.user._id, products: [] } },
    //   { new: true, upsert: true }
    // );
    let cart = await Cart.findOneAndUpdate(
  { user: req.user._id },
  { $setOnInsert: { user: req.user._id, products: [] } },
  { returnDocument: "after", upsert: true }
);

    const existingItem = cart.products.find(
      (p) => p.product_id.toString() === product_id
    );

    const newQuantity = existingItem ? existingItem.quantity + qty : qty;

    if (newQuantity > product.quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.quantity} units of ${product.name} available`,
      });
    }

    if (existingItem) {
      existingItem.quantity = newQuantity;
    } else {
      cart.products.push({ product_id, quantity: qty });
    }
    
    await cart.save();
    await cart.populate("products.product_id");

    const { totals } = await buildResponse(req.user._id);
    res.status(200).json({ success: true, message: "Product added to cart", data: { cart, totals } });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/cart/getCart
// const getCart = async (req, res, next) => {
//   try {
//     const { cart, totals } = await buildResponse(req.user._id);
//     res.status(200).json({ success: true, data: { cart, totals } });
//   } catch (error) {
//     next(error);
//   }
// };
// const getCart = async (req, res, next) => {
//   try {
//     const { cart, totals } = await buildResponse(req.user._id);

//     console.log("Cart:", cart);
//     console.log("Products:", cart?.products);

//     res.status(200).json({
//       success: true,
//       data: { cart, totals },
//     });
//   } catch (error) {
//     next(error);
//   }
// };
const getCart = async (req, res, next) => {
  try {
    console.log("Logged in user:", req.user);

    const result = await buildResponse(req.user._id);

    console.log("Result:", result);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("GET CART ERROR:", error);
    next(error);
  }
};
const changeQuantity = (delta) => async (req, res, next) => {
  try {
    const { PRODUCT_ID } = req.params;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    const item = cart.products.find((p) => p.product_id.toString() === PRODUCT_ID);
    if (!item) {
      return res.status(404).json({ success: false, message: "Product not found in cart" });
    }

    const product = await Product.findById(PRODUCT_ID);
    const newQuantity = item.quantity + delta;

    if (newQuantity < 1) {
      return res.status(400).json({ success: false, message: "Quantity cannot be less than 1" });
    }
    if (product && newQuantity > product.quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.quantity} units available`,
      });
    }

    item.quantity = newQuantity;
    await cart.save();

    const { totals } = await buildResponse(req.user._id);
    res.status(200).json({ success: true, message: "Cart updated", data: { cart, totals } });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/cart/increaseQuantity/:PRODUCT_ID
const increaseQuantity = changeQuantity(1);

// @route PUT /api/cart/decreaseQuantity/:PRODUCT_ID
const decreaseQuantity = changeQuantity(-1);

// @route PUT /api/cart/updateQuantity/:PRODUCT_ID
const updateQuantity = async (req, res, next) => {
  try {
    const { PRODUCT_ID } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    const product = await Product.findById(PRODUCT_ID);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (quantity > product.quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${product.quantity} units available`,
      });
    }

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.products.find(
      (p) => p.product_id.toString() === PRODUCT_ID
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }

    item.quantity = quantity;

    await cart.save();
    await cart.populate("products.product_id");

    const { totals } = await buildResponse(req.user._id);

    res.status(200).json({
      success: true,
      message: "Cart updated",
      data: { cart, totals },
    });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/cart/removeProduct/:PRODUCT_ID
const removeProduct = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    cart.products = cart.products.filter(
      (p) => p.product_id.toString() !== req.params.PRODUCT_ID
    );
    await cart.save();

    const { totals } = await buildResponse(req.user._id);
    res.status(200).json({ success: true, message: "Product removed from cart", data: { cart, totals } });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/cart/clearCart
const clearCart = async (req, res, next) => {
  try {
   const cart = await Cart.findOne({ user: req.user._id });
    if (cart) {
      cart.products = [];
      await cart.save();
    }
    res.status(200).json({ success: true, message: "Cart cleared" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addToCart,
  getCart,
  increaseQuantity,
  decreaseQuantity,
  updateQuantity,
  removeProduct,
  clearCart,
};
