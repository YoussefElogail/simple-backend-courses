const asyncWrapper = require("../middlewares/asyncWrapper");
const User = require("../models/user.model");
const { SUCCESS, FAIL, ERROR } = require("../utils/httpStatusText");
const appError = require("../utils/appError");
const bcrypt = require("bcryptjs");
const generateJWT = require("../utils/generateJWT");

const getAllUsers = asyncWrapper(async (req, res) => {
  const { limit, page } = req.query;
  const users = await User.find(
    {
      //  price: { $gt: 200 } // Example of filtering
    },
    { __v: false, password: false }
  )
    .limit(limit || 10)
    .skip(page ? (page - 1) * limit : 0);
  res.json({
    status: SUCCESS,
    data: { users },
  });
});

const register = asyncWrapper(async (req, res, next) => {
  const { first_name, last_name, email, password, role } = req.body;
  const oldUser = await User.findOne({ email });
  if (oldUser) {
    const error = appError.create("user already exists", 400, FAIL);
    return next(error);
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({
    first_name,
    last_name,
    email,
    password: hashedPassword,
    role,
    avatar: req.file.filename,
  });

  // generate token
  const token = generateJWT({
    email: newUser.email,
    id: newUser._id,
    role: newUser.role,
  });
  newUser.token = token;

  await newUser.save();
  res.json({
    status: SUCCESS,
    data: { user: newUser },
  });
});

const login = asyncWrapper(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    const error = appError.create("email and password is required", 400, FAIL);
    return next(error);
  }
  const user = await User.findOne({ email });
  let matchedPass = false;
  if (user) {
    matchedPass = await bcrypt.compare(password, user.password);
  } else {
    const error = appError.create("email is wrong", 400, FAIL);
    return next(error);
  }

  if (user && matchedPass) {
    const token = await generateJWT({
      email: user.email,
      id: user._id,
      role: user.role,
    });
    console.log(token);
    return res.status(200).json({
      status: SUCCESS,
      data: {
        token,
      },
    });
  } else {
    const error = appError.create("something wrong", 500, ERROR);
    return next(error);
  }
});

module.exports = {
  getAllUsers,
  register,
  login,
};
