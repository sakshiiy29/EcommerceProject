const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const validate = require("../middleware/validationMiddleware");
const {
  registerValidator,
  loginValidator,
  changePasswordValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
} = require("../validators/authValidator");

router.post("/register", registerValidator, validate, authController.register);
router.post("/login", loginValidator, validate, authController.login);
router.get("/getUserInfo", authMiddleware, authController.getUserInfo);
router.put(
  "/changePassword",
  authMiddleware,
  changePasswordValidator,
  validate,
  authController.changePassword
);
router.post(
  "/forgotPassword",
  forgotPasswordValidator,
  validate,
  authController.forgotPassword
);
router.post(
  "/resetPassword",
  resetPasswordValidator,
  validate,
  authController.resetPassword
);

module.exports = router;
