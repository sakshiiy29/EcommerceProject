const { body } = require("express-validator");

const createCategoryValidator = [
  body("categoryName").trim().notEmpty().withMessage("Category name is required"),
];

const updateCategoryValidator = [
  body("categoryName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Category name cannot be empty"),
];

module.exports = { createCategoryValidator, updateCategoryValidator };
