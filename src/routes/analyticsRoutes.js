const express = require('express');
const router = express.Router();
const {
  getTestAnalytics,
  getStudentAnalytics
} = require('../controllers/analyticsController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// All routes require authentication and teacher/admin role
router.use(protect);
router.use(authorize('teacher', 'admin'));

// Test analytics
router.get('/test/:testId', getTestAnalytics);

// Student analytics
router.get('/student/:studentId', getStudentAnalytics);

module.exports = router;
