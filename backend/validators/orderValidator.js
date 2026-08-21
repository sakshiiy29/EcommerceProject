const { body } = require("express-validator");

const placeOrderValidator = [
  body("shippingAddress.name").trim().notEmpty().withMessage("Name is required"),
  body("shippingAddress.contactNumber")
    .matches(/^\d{7,15}$/)
    .withMessage("Please provide a valid contact number"),
  body("shippingAddress.houseNumber").trim().notEmpty().withMessage("House number is required"),
  body("shippingAddress.area").trim().notEmpty().withMessage("Area is required"),
  body("shippingAddress.city").trim().notEmpty().withMessage("City is required"),
  body("shippingAddress.state").trim().notEmpty().withMessage("State is required"),
  body("shippingAddress.country").trim().notEmpty().withMessage("Country is required"),
  body("shippingAddress.pincode").trim().notEmpty().withMessage("Pincode is required"),
  body("paymentMethod")
    .isIn(["cash_on_delivery", "online"])
    .withMessage("Invalid payment method"),
];

const updateOrderStatusValidator = [
  body("orderStatus")
    .isIn([
      "placed",
      "confirmed",
      "processing",
      "shipped",
      "out_for_delivery",
      "delivered",
      "cancelled",
    ])
    .withMessage("Invalid order status"),
];

module.exports = { placeOrderValidator, updateOrderStatusValidator };
