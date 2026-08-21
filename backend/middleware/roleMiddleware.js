/**
 * Usage:
 *   authorizeRoles("admin")
 *   authorizeRoles("admin", "vendor")
 *   authorizeRoles("customer")
 *
 * Must be used AFTER authMiddleware so req.user is populated.
 */
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, please log in",
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: you do not have access to this resource",
      });
    }

    next();
  };
};

module.exports = authorizeRoles;
