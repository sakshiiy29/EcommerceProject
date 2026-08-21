const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All cart routes require a logged-in customer
router.use(authMiddleware, authorizeRoles("customer"));

router.post("/addToCart", cartController.addToCart);
router.get("/getCart", cartController.getCart);
router.put("/increaseQuantity/:PRODUCT_ID", cartController.increaseQuantity);
router.put("/decreaseQuantity/:PRODUCT_ID", cartController.decreaseQuantity);
router.put("/updateQuantity/:PRODUCT_ID", cartController.updateQuantity);
router.delete("/removeProduct/:PRODUCT_ID", cartController.removeProduct);
router.delete("/clearCart", cartController.clearCart);

module.exports = router;
