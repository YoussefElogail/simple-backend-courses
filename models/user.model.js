const mongoose = require("mongoose");
const validator = require("validator");
const userRoles = require("../utils/userRoles");

const userSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: true,
  },
  last_name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: [validator.isEmail, "field must be an email"],
  },
  password: {
    type: String,
    required: true,
  },
  token: String,
  role: {
    type: String,
    enum: [userRoles.ADMIN, userRoles.MANGER, userRoles.USER],
    default: userRoles.USER,
  },
  avatar: {
    type: String,
    default: "/uploads/image.jpg",
  },
});

module.exports = mongoose.model("User", userSchema);
