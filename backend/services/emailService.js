const sendEmail = require("../utils/sendEmail");

const sendWelcomeEmail = async (user) => {
  await sendEmail({
    to: user.email,
    subject: "Welcome to our store!",
    html: `<p>Hi ${user.name},</p><p>Thanks for registering with us. Happy shopping!</p>`,
  });
};

const sendPasswordResetEmail = async (user, resetTokenOrOtp) => {
  await sendEmail({
    to: user.email,
    subject: "Password Reset Request",
    html: `<p>Hi ${user.name},</p><p>Use the following code/link to reset your password:</p><p><strong>${resetTokenOrOtp}</strong></p><p>If you did not request this, please ignore this email.</p>`,
  });
};

const sendOrderConfirmationEmail = async (user, order) => {
  const itemsHtml = order.products
    .map(
      (p) =>
        `<li>${p.productName} x ${p.quantity} - ₹${p.finalPrice * p.quantity}</li>`
    )
    .join("");

  await sendEmail({
    to: user.email,
    subject: `Order Confirmed - #${order._id}`,
    html: `<p>Hi ${user.name},</p><p>Your order has been placed successfully.</p><ul>${itemsHtml}</ul><p>Total: ₹${order.totalAmount}</p>`,
  });
};

const sendOrderStatusEmail = async (user, order) => {
  const statusLabels = {
    placed: "Order Placed",
    confirmed: "Order Confirmed",
    processing: "Order Processing",
    shipped: "Order Shipped",
    out_for_delivery: "Out for Delivery",
    delivered: "Order Delivered",
    cancelled: "Order Cancelled",
  };

  await sendEmail({
    to: user.email,
    subject: `Order Update - ${statusLabels[order.orderStatus] || order.orderStatus}`,
    html: `<p>Hi ${user.name},</p><p>Your order #${order._id} status has been updated to: <strong>${statusLabels[order.orderStatus] || order.orderStatus}</strong>.</p>`,
  });
};

module.exports = {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusEmail,
};
