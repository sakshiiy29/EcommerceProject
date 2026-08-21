const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { uploadProfileImage } = require("../middleware/uploadMiddleware");

router.get("/getAllUsers", authMiddleware, authorizeRoles("admin"), userController.getAllUsers);
router.get("/getUserById/:USER_ID", authMiddleware, authorizeRoles("admin"), userController.getUserById);
router.put("/updateProfile", authMiddleware, userController.updateProfile);
router.put("/uploadProfileImage", authMiddleware, uploadProfileImage, userController.uploadProfileImage);
router.put("/updateRole/:USER_ID", authMiddleware, authorizeRoles("admin"), userController.updateUserRole);
router.put("/updateStatus/:USER_ID", authMiddleware, authorizeRoles("admin"), userController.updateUserStatus);
router.delete("/deleteUser/:USER_ID", authMiddleware, authorizeRoles("admin"), userController.deleteUser);

module.exports = router;
