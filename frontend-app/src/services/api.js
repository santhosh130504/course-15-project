import axios from 'axios';
//Centralized API calls to backend service
// Base URLs for our microservices
const TASK_SERVICE_URL = 'http://localhost:8081/api';
const USER_SERVICE_URL = 'http://localhost:8082/api';

// Helper function to get auth token
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = getAuthToken();
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

// ========== USER/AUTH APIs ==========

export const register = async (userData) => {
  try {
    const response = await axios.post(`${USER_SERVICE_URL}/auth/register`, userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Registration failed';
  }
};

export const login = async (credentials) => {
  try {
    const response = await axios.post(`${USER_SERVICE_URL}/auth/login`, credentials);
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Login failed';
  }
};

// ========== TASK APIs ==========

export const getAllTasks = async (userId) => {
  try {
    const response = await axios.get(`${TASK_SERVICE_URL}/tasks/user/${userId}`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch tasks';
  }
};

export const createTask = async (taskData) => {
  try {
    const response = await axios.post(`${TASK_SERVICE_URL}/tasks`, taskData, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to create task';
  }
};

export const updateTask = async (taskId, taskData) => {
  try {
    const response = await axios.put(`${TASK_SERVICE_URL}/tasks/${taskId}`, taskData, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to update task';
  }
};

export const deleteTask = async (taskId) => {
  try {
    await axios.delete(`${TASK_SERVICE_URL}/tasks/${taskId}`, {
      headers: getAuthHeaders()
    });
  } catch (error) {
    throw error.response?.data || 'Failed to delete task';
  }
};

export const markTaskComplete = async (taskId) => {
  try {
    const response = await axios.patch(`${TASK_SERVICE_URL}/tasks/${taskId}/complete`, {}, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to complete task';
  }
};

export const archiveTask = async (taskId) => {
  try {
    const response = await axios.patch(`${TASK_SERVICE_URL}/tasks/${taskId}/archive`, {}, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to archive task';
  }
};

export const getArchivedTasks = async (userId) => {
  try {
    const response = await axios.get(`${TASK_SERVICE_URL}/tasks/user/${userId}/archived`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch archived tasks';
  }
};

// ========== CATEGORY APIs ==========

export const getAllCategories = async (userId) => {
  try {
    const response = await axios.get(`${TASK_SERVICE_URL}/categories/user/${userId}`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to fetch categories';
  }
};

export const createCategory = async (categoryData) => {
  try {
    const response = await axios.post(`${TASK_SERVICE_URL}/categories`, categoryData, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || 'Failed to create category';
  }
};
