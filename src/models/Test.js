const mongoose = require('mongoose');
const { TEST_TYPES, TEST_STATUS } = require('../config/constants');

const testSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Test title is required']
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  totalMarks: {
    type: Number,
    required: true
  },
  isPublished: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Test', testSchema);
