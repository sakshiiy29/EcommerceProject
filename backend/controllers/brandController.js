const Brand = require("../models/brandModel");

// @route POST /api/brands/createBrand (Admin only)
const createBrand = async (req, res, next) => {
  try {
    const { brandName } = req.body;

    const existing = await Brand.findOne({ brandName });
    if (existing) {
      return res.status(400).json({ success: false, message: "Brand name already exists" });
    }

    const brandImage = req.file ? `/uploads/brands/${req.file.filename}` : "";

    const brand = await Brand.create({
      brandName,
      brandImage,
      createdBy: req.user._id,
      updatedBy: req.user._id,
    });

    res.status(201).json({ success: true, message: "Brand created successfully", data: brand });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/brands/getAllBrands
const getAllBrands = async (req, res, next) => {
  try {
    const brands = await Brand.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: brands });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/brands/getActiveBrands
const getActiveBrands = async (req, res, next) => {
  try {
    const brands = await Brand.find({ isActive: true }).sort({ brandName: 1 });
    res.status(200).json({ success: true, data: brands });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/brands/getBrandById/:BRAND_ID
const getBrandById = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.BRAND_ID);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }
    res.status(200).json({ success: true, data: brand });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/brands/updateBrand/:BRAND_ID (Admin only)
const updateBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.BRAND_ID);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }

    if (req.body.brandName) brand.brandName = req.body.brandName;
    if (req.file) brand.brandImage = `/uploads/brands/${req.file.filename}`;
    brand.updatedBy = req.user._id;

    await brand.save();

    res.status(200).json({ success: true, message: "Brand updated successfully", data: brand });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/brands/deleteBrand/:BRAND_ID (Admin only)
const deleteBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.BRAND_ID);
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }
    res.status(200).json({ success: true, message: "Brand deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/brands/updateBrandStatus/:BRAND_ID (Admin only)
const updateBrandStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;
    const brand = await Brand.findByIdAndUpdate(
      req.params.BRAND_ID,
      { isActive, updatedBy: req.user._id },
      { new: true }
    );
    if (!brand) {
      return res.status(404).json({ success: false, message: "Brand not found" });
    }
    res.status(200).json({ success: true, message: "Brand status updated", data: brand });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBrand,
  getAllBrands,
  getActiveBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
  updateBrandStatus,
};
