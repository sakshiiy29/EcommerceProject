const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const validate = require("../middleware/validationMiddleware");
const { placeOrderValidator, updateOrderStatusValidator } = require("../validators/orderValidator");

router.post(
  "/placeOrder",
  authMiddleware,
  authorizeRoles("customer"),
  placeOrderValidator,
  validate,
  orderController.placeOrder
);
router.get("/getMyOrders", authMiddleware, authorizeRoles("customer"), orderController.getMyOrders);
router.get("/getOrderById/:ORDER_ID", authMiddleware, orderController.getOrderById);
router.put(
  "/cancelOrder/:ORDER_ID",
  authMiddleware,
  authorizeRoles("customer"),
  orderController.cancelOrder
);
router.get("/getAllOrders", authMiddleware, authorizeRoles("admin"), orderController.getAllOrders);
router.put(
  "/updateOrderStatus/:ORDER_ID",
  authMiddleware,
  authorizeRoles("admin"),
  updateOrderStatusValidator,
  validate,
  orderController.updateOrderStatus
);
router.get("/getVendorOrders", authMiddleware, authorizeRoles("vendor"), orderController.getVendorOrders);

module.exports = router;
