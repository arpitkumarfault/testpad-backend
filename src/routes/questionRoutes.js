const express = require('express');
const router = express.Router();
const {
  getAllQuestions,
  getQuestionById,
  createQuestion,
  updateQuestion,
  deleteQuestion
} = require('../controllers/questionController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// All routes require authentication and teacher/admin role
router.use(protect);
router.use(authorize('teacher', 'admin'));

// Question CRUD operations
router.route('/')
  .get(getAllQuestions)
  .post(createQuestion);

router.route('/:id')
  .get(getQuestionById)
  .put(updateQuestion)
  .delete(deleteQuestion);

module.exports = router;
