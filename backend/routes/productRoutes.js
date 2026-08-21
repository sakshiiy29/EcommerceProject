const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const { uploadProductImages } = require("../middleware/uploadMiddleware");
const validate = require("../middleware/validationMiddleware");
const { createProductValidator, updateProductValidator } = require("../validators/productValidator");

router.post(
  "/createProduct",
  authMiddleware,
  authorizeRoles("admin", "vendor"),
  uploadProductImages,
  createProductValidator,
  validate,
  productController.createProduct
);

// Static/specific routes BEFORE dynamic :PRODUCT_ID routes
router.get("/getAllProducts", productController.getAllProducts);
router.get("/getFeaturedProducts", productController.getFeaturedProducts);
router.get("/getLatestProducts", productController.getLatestProducts);
router.get("/getTopRatedProducts", productController.getTopRatedProducts);
router.get("/search", productController.searchProducts);
router.get("/filter", productController.filterProducts);
router.get("/sort", productController.sortProducts);
router.get(
  "/getMyProducts",
  authMiddleware,
  authorizeRoles("vendor"),
  productController.getMyProducts
);
router.get("/getProductsByCategory/:CATEGORY_ID", productController.getProductsByCategory);
router.get("/getProductsByBrand/:BRAND_ID", productController.getProductsByBrand);
router.get("/getProductsByVendor/:VENDOR_ID", productController.getProductsByVendor);

router.get("/getProductById/:PRODUCT_ID", productController.getProductById);
router.put(
  "/updateProduct/:PRODUCT_ID",
  authMiddleware,
  authorizeRoles("admin", "vendor"),
  uploadProductImages,
  updateProductValidator,
  validate,
  productController.updateProduct
);
router.delete(
  "/deleteProduct/:PRODUCT_ID",
  authMiddleware,
  authorizeRoles("admin", "vendor"),
  productController.deleteProduct
);

module.exports = router;
