const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post(
  "/addReview/:PRODUCT_ID",
  authMiddleware,
  authorizeRoles("customer"),
  reviewController.addReview
);
router.get("/getReviews/:PRODUCT_ID", reviewController.getReviews);
router.put(
  "/updateReview/:PRODUCT_ID/:REVIEW_ID",
  authMiddleware,
  authorizeRoles("customer"),
  reviewController.updateReview
);
router.delete(
  "/deleteReview/:PRODUCT_ID/:REVIEW_ID",
  authMiddleware,
  reviewController.deleteReview
);

module.exports = router;
