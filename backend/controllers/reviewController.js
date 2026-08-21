const Product = require("../models/productModel");

// @route POST /api/reviews/addReview/:PRODUCT_ID (logged-in customers only)
const addReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: "Rating must be between 1 and 5" });
    }
    if (!comment || !comment.trim()) {
      return res.status(400).json({ success: false, message: "Comment cannot be empty" });
    }

    const product = await Product.findById(req.params.PRODUCT_ID);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const alreadyReviewed = product.reviews.find(
      (r) => r.user_id.toString() === req.user._id.toString()
    );
    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: "You have already reviewed this product" });
    }

    product.reviews.push({ user_id: req.user._id, rating, comment });
    await product.save();

    res.status(201).json({ success: true, message: "Review added successfully", data: product });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/reviews/getReviews/:PRODUCT_ID
const getReviews = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.PRODUCT_ID).populate(
      "reviews.user_id",
      "name profileImage"
    );
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      data: {
        reviews: product.reviews,
        averageRating: product.averageRating,
        totalReviews: product.totalReviews,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/reviews/updateReview/:PRODUCT_ID/:REVIEW_ID (own review only)
const updateReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;

    const product = await Product.findById(req.params.PRODUCT_ID);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const review = product.reviews.id(req.params.REVIEW_ID);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    if (review.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "You can only update your own review" });
    }

    if (rating !== undefined) {
      if (rating < 1 || rating > 5) {
        return res.status(400).json({ success: false, message: "Rating must be between 1 and 5" });
      }
      review.rating = rating;
    }
    if (comment !== undefined) {
      if (!comment.trim()) {
        return res.status(400).json({ success: false, message: "Comment cannot be empty" });
      }
      review.comment = comment;
    }

    await product.save();

    res.status(200).json({ success: true, message: "Review updated successfully", data: product });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/reviews/deleteReview/:PRODUCT_ID/:REVIEW_ID (own review, or Admin)
const deleteReview = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.PRODUCT_ID);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const review = product.reviews.id(req.params.REVIEW_ID);
    if (!review) {
      return res.status(404).json({ success: false, message: "Review not found" });
    }

    const isOwner = review.user_id.toString() === req.user._id.toString();
    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({ success: false, message: "You can only delete your own review" });
    }

    review.deleteOne();
    await product.save();

    res.status(200).json({ success: true, message: "Review deleted successfully", data: product });
  } catch (error) {
    next(error);
  }
};

module.exports = { addReview, getReviews, updateReview, deleteReview };
