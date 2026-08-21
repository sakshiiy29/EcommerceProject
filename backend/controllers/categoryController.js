const Category = require("../models/categoryModel");

// @route POST /api/categories/createCategory (Admin only)
const createCategory = async (req, res, next) => {
  try {
    const { categoryName } = req.body;

    const existing = await Category.findOne({ categoryName });
    if (existing) {
      return res.status(400).json({ success: false, message: "Category name already exists" });
    }

    const categoryImage = req.file ? `/uploads/categories/${req.file.filename}` : "";

    const category = await Category.create({
      categoryName,
      categoryImage,
      createdBy: req.user._id,
      updatedBy: req.user._id,
    });

    res.status(201).json({ success: true, message: "Category created successfully", data: category });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/categories/getAllCategories
const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/categories/getActiveCategories
const getActiveCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ categoryName: 1 });
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/categories/getCategoryById/:CATEGORY_ID
const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.CATEGORY_ID);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.status(200).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/categories/updateCategory/:CATEGORY_ID (Admin only)
const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.CATEGORY_ID);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    if (req.body.categoryName) category.categoryName = req.body.categoryName;
    if (req.file) category.categoryImage = `/uploads/categories/${req.file.filename}`;
    category.updatedBy = req.user._id;

    await category.save();

    res.status(200).json({ success: true, message: "Category updated successfully", data: category });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/categories/deleteCategory/:CATEGORY_ID (Admin only)
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.CATEGORY_ID);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.status(200).json({ success: true, message: "Category deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/categories/updateCategoryStatus/:CATEGORY_ID (Admin only)
const updateCategoryStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;
    const category = await Category.findByIdAndUpdate(
      req.params.CATEGORY_ID,
      { isActive, updatedBy: req.user._id },
      { new: true }
    );
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.status(200).json({ success: true, message: "Category status updated", data: category });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  getActiveCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  updateCategoryStatus,
};
