const Assignment = require('../models/Assignment');

// GET /api/assignments - get all assignments
const getAllAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find({}, 'title description difficulty tables');
    res.json({ success: true, data: assignments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/assignments/:id - get single assignment
const getAssignmentById = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }
    res.json({ success: true, data: assignment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllAssignments, getAssignmentById };