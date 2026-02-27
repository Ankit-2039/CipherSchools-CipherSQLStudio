import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

// Get hint from LLM
export const getHint = async (assignmentId, userQuery) => {
  const response = await axios.post(`${API_URL}/api/hint`, {
    assignmentId,
    userQuery,
  });
  return response.data;
};