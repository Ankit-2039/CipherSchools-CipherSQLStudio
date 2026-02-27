import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

// Get all assignments
export const getAllAssignments = async () => {
  const response = await axios.get(`${API_URL}/api/assignments`);
  return response.data;
};

// Get single assignment by id
export const getAssignmentById = async (id) => {
  const response = await axios.get(`${API_URL}/api/assignments/${id}`);
  return response.data;
};