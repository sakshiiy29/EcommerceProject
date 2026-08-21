const express = require("express");
const router = express.Router();
const brandController = require("../controllers/brandController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { uploadBrandImage } = require("../middleware/uploadMiddleware");
const validate = require("../middleware/validationMiddleware");
const { createBrandValidator, updateBrandValidator } = require("../validators/brandValidator");

router.post(
  "/createBrand",
  authMiddleware,
  authorizeRoles("admin"),
  uploadBrandImage,
  createBrandValidator,
  validate,
  brandController.createBrand
);
router.get("/getAllBrands", brandController.getAllBrands);
router.get("/getActiveBrands", brandController.getActiveBrands);
router.get("/getBrandById/:BRAND_ID", brandController.getBrandById);
router.put(
  "/updateBrand/:BRAND_ID",
  authMiddleware,
  authorizeRoles("admin"),
  uploadBrandImage,
  updateBrandValidator,
  validate,
  brandController.updateBrand
);
router.delete("/deleteBrand/:BRAND_ID", authMiddleware, authorizeRoles("admin"), brandController.deleteBrand);
router.put(
  "/updateBrandStatus/:BRAND_ID",
  authMiddleware,
  authorizeRoles("admin"),
  brandController.updateBrandStatus
);

module.exports = router;
