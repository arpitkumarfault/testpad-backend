const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getAllUsers,
  updateUser,
  getAnalytics
} = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// All routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// Admin dashboard
router.get('/dashboard', getDashboard);

// User management
router.get('/users', getAllUsers);
router.put('/users/:id', updateUser);

// Platform analytics
router.get('/analytics', getAnalytics);

module.exports = router;
