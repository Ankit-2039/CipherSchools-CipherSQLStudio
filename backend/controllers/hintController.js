const { getHint } = require('../services/llmService');
const Assignment  = require('../models/Assignment');

const getAssignmentHint = async (req, res) => {
  const { assignmentId, userQuery } = req.body;

  if (!assignmentId) {
    return res.status(400).json({
      success: false,
      message: 'assignmentId is required',
    });
  }

  try {
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: 'Assignment not found',
      });
    }

    const hint = await getHint(assignment.question, userQuery);
    res.json({ success: true, hint });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get hint: ' + error.message,
    });
  }
};

module.exports = { getAssignmentHint };