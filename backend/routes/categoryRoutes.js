const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { uploadCategoryImage } = require("../middleware/uploadMiddleware");
const validate = require("../middleware/validationMiddleware");
const { createCategoryValidator, updateCategoryValidator } = require("../validators/categoryValidator");

router.post(
  "/createCategory",
  authMiddleware,
  authorizeRoles("admin"),
  uploadCategoryImage,
  createCategoryValidator,
  validate,
  categoryController.createCategory
);
router.get("/getAllCategories", categoryController.getAllCategories);
router.get("/getActiveCategories", categoryController.getActiveCategories);
router.get("/getCategoryById/:CATEGORY_ID", categoryController.getCategoryById);
router.put(
  "/updateCategory/:CATEGORY_ID",
  authMiddleware,
  authorizeRoles("admin"),
  uploadCategoryImage,
  updateCategoryValidator,
  validate,
  categoryController.updateCategory
);
router.delete(
  "/deleteCategory/:CATEGORY_ID",
  authMiddleware,
  authorizeRoles("admin"),
  categoryController.deleteCategory
);
router.put(
  "/updateCategoryStatus/:CATEGORY_ID",
  authMiddleware,
  authorizeRoles("admin"),
  categoryController.updateCategoryStatus
);

module.exports = router;
