const pool = require('../config/postgres');

// POST /api/query/execute
const executeQuery = async (req, res) => {
  const { query } = req.body;

  try {
    const result = await pool.query(query);
    res.json({
      success: true,
      rows:    result.rows,
      rowCount: result.rowCount,
      fields:  result.fields.map(f => f.name), // column names
    });
  } catch (error) {
    // Return SQL error to frontend clearly
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET /api/query/table/:tableName - get sample data for a table
const getTableData = async (req, res) => {
  const { tableName } = req.params;

  // Whitelist allowed table names for security
  const allowedTables = ['employees', 'orders'];
  if (!allowedTables.includes(tableName)) {
    return res.status(403).json({
      success: false,
      message: 'Access to this table is not allowed',
    });
  }

  try {
    const result = await pool.query(`SELECT * FROM ${tableName} LIMIT 10`);
    res.json({
      success: true,
      tableName,
      rows:   result.rows,
      fields: result.fields.map(f => f.name),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { executeQuery, getTableData };