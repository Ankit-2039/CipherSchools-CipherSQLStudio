// List of forbidden SQL keywords for security
const FORBIDDEN_KEYWORDS = [
  'DROP', 'DELETE', 'INSERT', 'UPDATE',
  'TRUNCATE', 'ALTER', 'CREATE', 'GRANT',
  'REVOKE', 'EXEC', 'EXECUTE',
];

const validateQuery = (req, res, next) => {
  const { query } = req.body;

  // Check query exists
  if (!query || typeof query !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Query is required and must be a string',
    });
  }

  // Check query is not empty
  if (query.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Query cannot be empty',
    });
  }

  // Check for forbidden keywords
  const upperQuery = query.toUpperCase();
  for (const keyword of FORBIDDEN_KEYWORDS) {
    // Use word boundary check to avoid false positives
    const regex = new RegExp(`\\b${keyword}\\b`);
    if (regex.test(upperQuery)) {
      return res.status(403).json({
        success: false,
        message: `Query contains forbidden keyword: ${keyword}. Only SELECT queries are allowed.`,
      });
    }
  }

  // Check query starts with SELECT
  if (!upperQuery.trim().startsWith('SELECT')) {
    return res.status(403).json({
      success: false,
      message: 'Only SELECT queries are allowed',
    });
  }

  next();
};

module.exports = validateQuery;