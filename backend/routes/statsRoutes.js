const express = require("express");
const router = express.Router();
const statsController = require("../controllers/statsController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/admin", authMiddleware, authorizeRoles("admin"), statsController.getAdminStats);
router.get("/vendor", authMiddleware, authorizeRoles("vendor"), statsController.getVendorStats);

module.exports = router;
