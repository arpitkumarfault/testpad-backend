const express = require('express');
const router = express.Router();
const {
  getAllTests,
  getTestById,
  createTest,
  updateTest,
  deleteTest
} = require('../controllers/testController');
const { protect, authorize } = require('../middlewares/authMiddleware');
const { createTestValidator } = require('../validators/testValidator');
const validate = require('../middlewares/validation');

// All routes require authentication
router.use(protect);

// Test CRUD operations
router.route('/')
  .get(getAllTests)
  .post(
    authorize('teacher', 'admin'), 
    createTestValidator, 
    validate, 
    createTest
  );

router.route('/:id')
  .get(getTestById)
  .put(authorize('teacher', 'admin'), updateTest)
  .delete(authorize('teacher', 'admin'), deleteTest);

module.exports = router;
