import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

// Execute SQL query
export const executeQuery = async (query) => {
  const response = await axios.post(`${API_URL}/api/query/execute`, { query });
  return response.data;
};

// Get sample table data
export const getTableData = async (tableName) => {
  const response = await axios.get(`${API_URL}/api/query/table/${tableName}`);
  return response.data;
};