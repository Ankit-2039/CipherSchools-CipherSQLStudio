const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true,
  },
  question: {
    type: String,
    required: true,
  },
  // PostgreSQL table names relevant to this assignment
  tables: {
    type: [String],
    required: true,
  },
  // hints for LLM context
  hints: {
    type: [String],
    default: [],
  },
}, { timestamps: true });

module.exports = mongoose.model('Assignment', assignmentSchema);