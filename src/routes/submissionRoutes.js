const express = require('express');
const router = express.Router();
const {
  submitTest,
  getMySubmissions,
  getSubmissionById
} = require('../controllers/submissionController');
const { protect } = require('../middlewares/authMiddleware');

// All routes require authentication
router.use(protect);

// Submit a test
router.post('/', submitTest);

// Get user's submissions
router.get('/', getMySubmissions);

// Get specific submission
router.get('/:id', getSubmissionById);

module.exports = router;
