const { body } = require("express-validator");
const createCourseValidation = [
  body("title")
    .isString()
    .withMessage("Title must be a string")
    .isLength({ min: 1 })
    .withMessage("Title must be at least 3 characters long"),
  body("price")
    .isNumeric()
    .withMessage("Price must be a number")
    .custom((value) => value > 0)
    .withMessage("Price must be greater than 0"),
];

module.exports = {
  createCourseValidation,
};
