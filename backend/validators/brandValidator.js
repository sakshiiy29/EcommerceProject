const { body } = require("express-validator");

const createBrandValidator = [
  body("brandName").trim().notEmpty().withMessage("Brand name is required"),
];

const updateBrandValidator = [
  body("brandName")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Brand name cannot be empty"),
];

module.exports = { createBrandValidator, updateBrandValidator };
