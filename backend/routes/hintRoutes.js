const express    = require('express');
const router     = express.Router();
const { getAssignmentHint } = require('../controllers/hintController');

router.post('/', getAssignmentHint);

module.exports = router;