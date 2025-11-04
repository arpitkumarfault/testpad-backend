const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getAvailableTests,
  getResults
} = require('../controllers/studentController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// All routes require authentication and student role
router.use(protect);
router.use(authorize('student'));

// Student dashboard
router.get('/dashboard', getDashboard);

// Available tests for students
router.get('/tests', getAvailableTests);

// Student results
router.get('/results', getResults);

module.exports = router;
