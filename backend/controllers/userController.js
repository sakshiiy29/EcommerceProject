const User = require("../models/userModel");

// @route GET /api/users/getAllUsers (Admin only)
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/users/getUserById/:USER_ID (Admin only)
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.USER_ID);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/users/updateProfile (logged-in user)
const updateProfile = async (req, res, next) => {
  try {
    const { name, contactNumber, address } = req.body;

    const user = await User.findById(req.user._id);
    if (name) user.name = name;
    if (contactNumber) user.contactNumber = contactNumber;
    if (address) user.address = address;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/users/uploadProfileImage
const uploadProfileImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const user = await User.findById(req.user._id);
    user.profileImage = `/uploads/profiles/${req.file.filename}`;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile image updated",
      data: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/users/updateRole/:USER_ID (Admin only)
const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!["admin", "vendor", "customer"].includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const user = await User.findByIdAndUpdate(
      req.params.USER_ID,
      { role },
      { new: true, runValidators: true }
    );
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, message: "Role updated", data: user });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/users/updateStatus/:USER_ID (Admin only)
const updateUserStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.USER_ID,
      { isActive },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: `User ${isActive ? "activated" : "deactivated"}`,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/users/deleteUser/:USER_ID (Admin only)
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.USER_ID);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.status(200).json({ success: true, message: "User deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateProfile,
  uploadProfileImage,
  updateUserRole,
  updateUserStatus,
  deleteUser,
};
