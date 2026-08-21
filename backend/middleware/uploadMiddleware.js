const multer = require("multer");
const path = require("path");
const fs = require("fs");

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const makeStorage = (subfolder) => {
  const uploadPath = path.join(__dirname, "..", "uploads", subfolder);
  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }

  return multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
      cb(null, uniqueName);
    },
  });
};

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const isValidExt = ALLOWED_EXTENSIONS.includes(ext);
  const isValidMime = ALLOWED_MIME_TYPES.includes(file.mimetype);

  if (isValidExt && isValidMime) {
    return cb(null, true);
  }
  cb(new Error("Invalid file type. Only jpg, jpeg, png, and webp are allowed."));
};

const buildUploader = (subfolder) =>
  multer({
    storage: makeStorage(subfolder),
    limits: { fileSize: MAX_FILE_SIZE },
    fileFilter,
  });

const uploadProfileImage = buildUploader("profiles").single("profileImage");
const uploadBrandImage = buildUploader("brands").single("brandImage");
const uploadCategoryImage = buildUploader("categories").single("categoryImage");
const uploadProductImages = buildUploader("products").fields([
  { name: "mainImage", maxCount: 1 },
  { name: "productImages", maxCount: 8 },
]);

// Wraps a multer middleware so errors are passed to next() as normal
// errors instead of throwing, so errorMiddleware can format the response.
const wrapMulter = (multerMiddleware) => (req, res, next) => {
  multerMiddleware(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "File is too large. Maximum allowed size is 5MB.",
        });
      }
      return res.status(400).json({ success: false, message: err.message });
    }
    if (err) {
      return res.status(400).json({ success: false, message: err.message });
    }
    next();
  });
};

module.exports = {
  uploadProfileImage: wrapMulter(uploadProfileImage),
  uploadBrandImage: wrapMulter(uploadBrandImage),
  uploadCategoryImage: wrapMulter(uploadCategoryImage),
  uploadProductImages: wrapMulter(uploadProductImages),
};
