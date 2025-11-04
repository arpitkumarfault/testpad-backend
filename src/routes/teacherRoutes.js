const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getMyTests,
  createTest,
  updateTest,
  deleteTest
} = require('../controllers/teacherController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { createTestValidator } = require('../validators/testValidator');
const validate = require('../middlewares/validation');

// All routes require authentication and teacher/admin role
router.use(protect);
router.use(authorize('teacher', 'admin'));

// Teacher dashboard
router.get('/dashboard', getDashboard);

// Test management
router.route('/tests')
  .get(getMyTests)
  .post(createTestValidator, validate, createTest);

router.route('/tests/:id')
  .put(updateTest)
  .delete(deleteTest);

module.exports = router;
