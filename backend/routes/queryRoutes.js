const express       = require('express');
const router        = express.Router();
const { executeQuery, getTableData } = require('../controllers/queryController');
const validateQuery = require('../middleware/queryValidator');

router.post('/execute',        validateQuery, executeQuery);
router.get('/table/:tableName',               getTableData);

module.exports = router;