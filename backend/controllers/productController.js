const Product = require("../models/productModel");

// @route POST /api/products/createProduct (Admin, Vendor)
const createProduct = async (req, res, next) => {
  try {
    const { name, description, category_id, brand_id, price, discount, quantity } = req.body;

    const existing = await Product.findOne({ name });
    if (existing) {
      return res.status(400).json({ success: false, message: "Product name already exists" });
    }

    if (!req.files || !req.files.mainImage) {
      return res.status(400).json({ success: false, message: "Main image is required" });
    }

    const mainImage = `/uploads/products/${req.files.mainImage[0].filename}`;
    const productImages = (req.files.productImages || []).map(
      (f) => `/uploads/products/${f.filename}`
    );

    const product = await Product.create({
      name,
      description,
      category_id,
      brand_id,
      price,
      discount: discount || 0,
      quantity,
      mainImage,
      productImages,
      createdBy: req.user._id,
      updatedBy: req.user._id,
    });

    res.status(201).json({ success: true, message: "Product created successfully", data: product });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getAllProducts?page=1&limit=10
const getAllProducts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find().populate("category_id brand_id").skip(skip).limit(limit).sort({ createdAt: -1 }),
      Product.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      data: products,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getProductById/:PRODUCT_ID
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.PRODUCT_ID).populate(
      "category_id brand_id reviews.user_id"
    );
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/products/updateProduct/:PRODUCT_ID (Admin or owning Vendor)
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.PRODUCT_ID);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const isOwner = product.createdBy?.toString() === req.user._id.toString();
    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({ success: false, message: "You can only update your own products" });
    }

    const fields = ["name", "description", "category_id", "brand_id", "price", "discount", "quantity"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) product[field] = req.body[field];
    });

    if (req.files?.mainImage) {
      product.mainImage = `/uploads/products/${req.files.mainImage[0].filename}`;
    }
    if (req.files?.productImages) {
      product.productImages = req.files.productImages.map((f) => `/uploads/products/${f.filename}`);
    }

    if (product.quantity > 0 && req.body.isAvailable === undefined) {
      product.isAvailable = true;
    }

    product.updatedBy = req.user._id;
    await product.save();

    res.status(200).json({ success: true, message: "Product updated successfully", data: product });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/products/deleteProduct/:PRODUCT_ID (Admin or owning Vendor)
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.PRODUCT_ID);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const isOwner = product.createdBy?.toString() === req.user._id.toString();
    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({ success: false, message: "You can only delete your own products" });
    }

    await product.deleteOne();
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getProductsByCategory/:CATEGORY_ID
const getProductsByCategory = async (req, res, next) => {
  try {
    const products = await Product.find({ category_id: req.params.CATEGORY_ID }).populate("brand_id category_id");
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getProductsByBrand/:BRAND_ID
const getProductsByBrand = async (req, res, next) => {
  try {
    const products = await Product.find({ brand_id: req.params.BRAND_ID }).populate("brand_id category_id");
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getProductsByVendor/:VENDOR_ID
const getProductsByVendor = async (req, res, next) => {
  try {
    const products = await Product.find({ createdBy: req.params.VENDOR_ID }).populate("brand_id category_id");
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getMyProducts (Vendor only)
const getMyProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ createdBy: req.user._id }).populate("brand_id category_id");
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getFeaturedProducts
const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ isFeatured: true, isAvailable: true }).limit(20);
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getLatestProducts
const getLatestProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ isAvailable: true }).sort({ createdAt: -1 }).limit(20);
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/getTopRatedProducts
const getTopRatedProducts = async (req, res, next) => {
  try {
    const products = await Product.aggregate([
      { $match: { isAvailable: true } },
      {
        $addFields: {
          averageRating: {
            $cond: [
              { $gt: [{ $size: "$reviews" }, 0] },
              { $avg: "$reviews.rating" },
              0,
            ],
          },
        },
      },
      { $sort: { averageRating: -1 } },
      { $limit: 20 },
    ]);
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/search?query=laptop
const searchProducts = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ success: false, message: "Search query is required" });
    }

    const regex = new RegExp(query, "i");

    const products = await Product.find({ name: regex })
      .populate("brand_id category_id")
      .lean();

    const brandOrCategoryMatches = await Product.find()
      .populate({ path: "brand_id", match: { brandName: regex } })
      .populate({ path: "category_id", match: { categoryName: regex } })
      .lean();

    const descriptionMatches = await Product.find({ description: regex })
      .populate("brand_id category_id")
      .lean();

    const combinedMap = new Map();
    [...products, ...descriptionMatches, ...brandOrCategoryMatches.filter(
      (p) => p.brand_id || p.category_id
    )].forEach((p) => combinedMap.set(p._id.toString(), p));

    res.status(200).json({ success: true, data: Array.from(combinedMap.values()) });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/filter?category=&brand=&minPrice=&maxPrice=&rating=
const filterProducts = async (req, res, next) => {
  try {
    const { category, brand, minPrice, maxPrice, rating } = req.query;
    const filter = {};

    if (category) filter.category_id = category;
    if (brand) filter.brand_id = brand;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let products = await Product.find(filter).populate("brand_id category_id");

    if (rating) {
      products = products.filter((p) => p.averageRating >= Number(rating));
    }

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/products/sort?sortBy=price&order=asc
const sortProducts = async (req, res, next) => {
  try {
    const { sortBy, order } = req.query;
    const direction = order === "desc" ? -1 : 1;

    let sortQuery = {};
    let products;

    switch (sortBy) {
      case "price":
        sortQuery = { price: direction };
        products = await Product.find().sort(sortQuery);
        break;
      case "newest":
        products = await Product.find().sort({ createdAt: -1 });
        break;
      case "oldest":
        products = await Product.find().sort({ createdAt: 1 });
        break;
      case "rating":
        products = await Product.aggregate([
          {
            $addFields: {
              averageRating: {
                $cond: [
                  { $gt: [{ $size: "$reviews" }, 0] },
                  { $avg: "$reviews.rating" },
                  0,
                ],
              },
            },
          },
          { $sort: { averageRating: -1 } },
        ]);
        break;
      case "discount":
        products = await Product.find().sort({ discount: -1 });
        break;
      default:
        products = await Product.find().sort({ createdAt: -1 });
    }

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getProductsByBrand,
  getProductsByVendor,
  getMyProducts,
  getFeaturedProducts,
  getLatestProducts,
  getTopRatedProducts,
  searchProducts,
  filterProducts,
  sortProducts,
};
