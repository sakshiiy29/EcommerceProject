const crypto = require("crypto");
const User = require("../models/userModel");
const generateToken = require("../utils/generateToken");
const {
  sendWelcomeEmail,
  sendPasswordResetEmail,
} = require("../services/emailService");

// In-memory reset token store: { token: { userId, expiresAt } }
// (A production app would persist this on the User document or a separate collection.)
const resetTokens = new Map();

// @route POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, password, contactNumber } = req.body;

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email is already registered",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      contactNumber,
    });

   // await sendWelcomeEmail(user);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password"
    );
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account has been deactivated",
      });
    }

    const token = generateToken(user._id, user.role);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user: user.toSafeObject(),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/auth/getUserInfo
const getUserInfo = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: req.user.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/auth/changePassword
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select("+password");
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/forgotPassword
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    // Always respond success to avoid leaking which emails are registered
    if (!user) {
      return res.status(200).json({
        success: true,
        message: "If that email is registered, a reset link has been sent",
      });
    }

    const token = crypto.randomBytes(32).toString("hex");
    resetTokens.set(token, {
      userId: user._id.toString(),
      expiresAt: Date.now() + 15 * 60 * 1000, // 15 minutes
    });

    await sendPasswordResetEmail(user, token);

    res.status(200).json({
      success: true,
      message: "If that email is registered, a reset link has been sent",
    });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/resetPassword
const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;

    const record = resetTokens.get(token);
    if (!record || record.expiresAt < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "Reset token is invalid or has expired",
      });
    }

    const user = await User.findById(record.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.password = newPassword;
    await user.save();
    resetTokens.delete(token);

    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getUserInfo,
  changePassword,
  forgotPassword,
  resetPassword,
};
