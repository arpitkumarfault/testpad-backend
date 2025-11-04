const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/userController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { updateUserValidator } = require('../validators/userValidator');
const validate = require('../middlewares/validation');

// All routes require authentication
router.use(protect);

// Get all users (Admin only)
router.get('/', authorize('admin'), getAllUsers);

// User-specific routes
router.route('/:id')
  .get(getUserById)
  .put(updateUserValidator, validate, updateUser)
  .delete(authorize('admin'), deleteUser);

module.exports = router;
