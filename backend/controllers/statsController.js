const User = require("../models/userModel");
const Brand = require("../models/brandModel");
const Category = require("../models/categoryModel");
const Product = require("../models/productModel");
const Order = require("../models/orderModel");

// @route GET /api/stats/admin (Admin only)
const getAdminStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalCustomers,
      totalVendors,
      totalBrands,
      totalCategories,
      totalProducts,
      totalOrders,
      pendingOrders,
      deliveredOrders,
      cancelledOrders,
      recentOrders,
      salesAgg,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "customer" }),
      User.countDocuments({ role: "vendor" }),
      Brand.countDocuments(),
      Category.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.countDocuments({ orderStatus: { $nin: ["delivered", "cancelled"] } }),
      Order.countDocuments({ orderStatus: "delivered" }),
      Order.countDocuments({ orderStatus: "cancelled" }),
      Order.find().sort({ createdAt: -1 }).limit(5),
      Order.aggregate([
        { $match: { orderStatus: { $ne: "cancelled" } } },
        { $group: { _id: null, totalSales: { $sum: "$totalAmount" } } },
      ]),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalCustomers,
        totalVendors,
        totalBrands,
        totalCategories,
        totalProducts,
        totalOrders,
        pendingOrders,
        deliveredOrders,
        cancelledOrders,
        totalSales: salesAgg[0]?.totalSales || 0,
        recentOrders,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/stats/vendor (Vendor only)
const getVendorStats = async (req, res, next) => {
  try {
    const vendorId = req.user._id;

    const [totalProducts, activeProducts, outOfStockProducts, vendorOrders] = await Promise.all([
      Product.countDocuments({ createdBy: vendorId }),
      Product.countDocuments({ createdBy: vendorId, isAvailable: true }),
      Product.countDocuments({ createdBy: vendorId, quantity: 0 }),
      Order.find({ "products.vendor_id": vendorId }).sort({ createdAt: -1 }),
    ]);

    let totalProductsSold = 0;
    let vendorRevenue = 0;

    vendorOrders.forEach((order) => {
      order.products
        .filter((p) => p.vendor_id?.toString() === vendorId.toString())
        .forEach((p) => {
          totalProductsSold += p.quantity;
          vendorRevenue += p.finalPrice * p.quantity;
        });
    });

    res.status(200).json({
      success: true,
      data: {
        totalProducts,
        activeProducts,
        outOfStockProducts,
        totalProductsSold,
        vendorRevenue: Math.round(vendorRevenue * 100) / 100,
        totalVendorOrders: vendorOrders.length,
        recentOrders: vendorOrders.slice(0, 5),
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAdminStats, getVendorStats };
