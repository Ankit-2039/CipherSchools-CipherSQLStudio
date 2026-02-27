// Formats ISO date string to YYYY-MM-DD
const formatValue = (value) => {
  if (typeof value === 'string' && value.match(/^\d{4}-\d{2}-\d{2}T/)) {
    return value.split('T')[0];
  }
  return value;
};

export default formatValue;