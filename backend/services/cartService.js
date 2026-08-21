const Cart = require("../models/cartModel");
const { calculateCartTotals } = require("../utils/calculatePrice");

/**
 * Fetch a customer's cart with populated product data and return it
 * along with computed totals. Returns null cart if none exists yet.
 */
const getCartWithTotals = async (userId) => {
const cart = await Cart.findOne({
  user: userId,
}).populate("products.product_id");

  if (!cart || cart.products.length === 0) {
    return {
      cart,
      items: [],
      totals: {
        subtotal: 0,
        totalDiscount: 0,
        finalCartAmount: 0,
        totalProducts: 0,
        totalQuantity: 0,
        lineItems: [],
      },
    };
  }

  const items = cart.products
    .filter((p) => p.product_id) // drop products that were deleted
    .map((p) => ({ product: p.product_id, quantity: p.quantity }));

  const totals = calculateCartTotals(items);

  return { cart, items, totals };
};

module.exports = { getCartWithTotals };
