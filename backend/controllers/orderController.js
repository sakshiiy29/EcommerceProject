const Order = require("../models/orderModel");
const { placeOrderForUser } = require("../services/orderService");
const {
  sendOrderConfirmationEmail,
  sendOrderStatusEmail,
} = require("../services/emailService");

// @route POST /api/orders/placeOrder (Customer only)
const placeOrder = async (req, res, next) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    const order = await placeOrderForUser(req.user._id, shippingAddress, paymentMethod);

    await sendOrderConfirmationEmail(req.user, order);

    res.status(201).json({ success: true, message: "Order placed successfully", data: order });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/orders/getMyOrders
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user_id: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/orders/getOrderById/:ORDER_ID
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.ORDER_ID);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    const isOwner = order.user_id.toString() === req.user._id.toString();
    const isVendorOfOrder = order.products.some(
      (p) => p.vendor_id?.toString() === req.user._id.toString()
    );

    if (req.user.role !== "admin" && !isOwner && !isVendorOfOrder) {
      return res.status(403).json({ success: false, message: "Unauthorized access to this order" });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/orders/cancelOrder/:ORDER_ID (owning Customer only)
const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.ORDER_ID);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    if (order.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "You can only cancel your own orders" });
    }
    if (order.orderStatus === "delivered") {
      return res.status(400).json({ success: false, message: "Delivered orders cannot be cancelled" });
    }
    if (order.orderStatus === "cancelled") {
      return res.status(400).json({ success: false, message: "Order is already cancelled" });
    }

    order.orderStatus = "cancelled";
    order.cancelledAt = new Date();
    await order.save();

    await sendOrderStatusEmail(req.user, order);

    res.status(200).json({ success: true, message: "Order cancelled successfully", data: order });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/orders/getAllOrders (Admin only)
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/orders/updateOrderStatus/:ORDER_ID (Admin only)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderStatus } = req.body;

    const order = await Order.findById(req.params.ORDER_ID);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    order.orderStatus = orderStatus;
    if (orderStatus === "delivered") order.deliveredAt = new Date();
    if (orderStatus === "cancelled") order.cancelledAt = new Date();

    await order.save();

    const User = require("../models/userModel");
    const customer = await User.findById(order.user_id);
    if (customer) await sendOrderStatusEmail(customer, order);

    res.status(200).json({ success: true, message: "Order status updated", data: order });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/orders/getVendorOrders (Vendor only)
const getVendorOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ "products.vendor_id": req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
  getVendorOrders,
};
