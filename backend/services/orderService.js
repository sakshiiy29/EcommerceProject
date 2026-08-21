const Cart = require("../models/cartModel");
const Order = require("../models/orderModel");
const Product = require("../models/productModel");
const { getCartWithTotals } = require("./cartService");

const DELIVERY_CHARGE_THRESHOLD = 500; // free delivery above this subtotal
const STANDARD_DELIVERY_CHARGE = 50;

/**
 * Full order placement workflow (spec section 14 "Order Processing Requirements"):
 * 1. Get the logged-in user's cart.
 * 2. Check that the cart is not empty.
 * 3. Validate each product (exists, active, available).
 * 4. Check available stock.
 * 5-8. Calculate item prices, discounts, subtotal, total discount.
 * 9. Add delivery charges if required.
 * 10. Calculate the final total.
 * 11. Create the order.
 * 12. Reduce product quantity.
 * 13. Clear the cart.
 * 14. (Email is sent by the calling controller so this service stays email-agnostic.)
 */
const placeOrderForUser = async (userId, shippingAddress, paymentMethod) => {
  const { cart, items, totals } = await getCartWithTotals(userId);

  if (!cart || items.length === 0) {
    const err = new Error("Your cart is empty");
    err.statusCode = 400;
    throw err;
  }

  // Validate each product: exists, active, available, sufficient stock
  for (const { product, quantity } of items) {
    if (!product) {
      const err = new Error("One of the products in your cart no longer exists");
      err.statusCode = 400;
      throw err;
    }
    if (!product.isAvailable) {
      const err = new Error(`${product.name} is currently unavailable`);
      err.statusCode = 400;
      throw err;
    }
    if (quantity > product.quantity) {
      const err = new Error(
        `Insufficient stock for ${product.name}. Only ${product.quantity} left.`
      );
      err.statusCode = 400;
      throw err;
    }
  }

  const deliveryCharge =
    totals.finalCartAmount >= DELIVERY_CHARGE_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_CHARGE;

  const totalAmount =
    Math.round((totals.finalCartAmount + deliveryCharge) * 100) / 100;

  const orderProducts = totals.lineItems.map(({ product, quantity }) => ({
    product_id: product._id,
    vendor_id: product.createdBy,
    productName: product.name,
    productImage: product.mainImage,
    quantity,
    price: product.price,
    discount: product.discount,
    finalPrice: product.finalPrice,
  }));

  const order = await Order.create({
    user_id: userId,
    products: orderProducts,
    shippingAddress,
    subtotal: totals.subtotal,
    discountAmount: totals.totalDiscount,
    deliveryCharge,
    totalAmount,
    paymentMethod,
    paymentStatus: paymentMethod === "online" ? "pending" : "pending",
    orderStatus: "placed",
  });

  // Reduce stock for each product
  await Promise.all(
    totals.lineItems.map(({ product, quantity }) =>
      Product.findByIdAndUpdate(product._id, {
        $inc: { quantity: -quantity },
      })
    )
  );

  // Re-check availability flags for products that hit zero stock
  await Product.updateMany(
    { _id: { $in: totals.lineItems.map((li) => li.product._id) }, quantity: { $lte: 0 } },
    { $set: { isAvailable: false } }
  );

  // Clear the cart
  cart.products = [];
  await cart.save();

  return order;
};

module.exports = { placeOrderForUser };
