const User = require('../models/User');
const jwt = require('jsonwebtoken');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

exports.register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    return ApiResponse.error(res, 'User already exists', 400);
  }

  const user = await User.create({ name, email, password, role: role || 'student' });
  const token = generateToken(user._id);

  ApiResponse.success(res, { user, token }, 'User registered successfully', 201);
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    return ApiResponse.error(res, 'Invalid credentials', 401);
  }

  const token = generateToken(user._id);
  ApiResponse.success(res, { user, token }, 'Login successful');
});

exports.getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  ApiResponse.success(res, { user });
});

exports.logout = asyncHandler(async (req, res) => {
  ApiResponse.success(res, null, 'Logout successful');
});
