import axios from 'axios';
import authService from './authService';
// All task-related API calls (CRUD operations, subtasks, archiving)
const API_URL = 'http://localhost:8081/api/tasks';

class TaskService {
  async getAllTasks(userId) {
    const response = await axios.get(`${API_URL}/user/${userId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async createTask(taskData) {
    const response = await axios.post(API_URL, taskData, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }

  async updateTask(taskId, taskData) {
    const response = await axios.put(`${API_URL}/${taskId}`, taskData, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }

  async deleteTask(taskId) {
    const response = await axios.delete(`${API_URL}/${taskId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async archiveTask(taskId) {
    const response = await axios.patch(`${API_URL}/${taskId}/archive`, {}, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }

  async unarchiveTask(taskId) {
    const response = await axios.patch(`${API_URL}/${taskId}/unarchive`, {}, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }

  async getArchivedTasks(userId) {
    const response = await axios.get(`${API_URL}/user/${userId}/archived`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async getTaskStats(userId) {
    const response = await axios.get(`${API_URL}/user/${userId}/stats`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async toggleComplete(taskId) {
    const response = await axios.put(`${API_URL}/${taskId}/toggle-complete`, {}, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }

  async getUpcomingTasks(userId) {
    const response = await axios.get(`${API_URL}/user/${userId}/upcoming`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async getTodayTasks(userId) {
    const today = new Date().toISOString().split('T')[0];
    const response = await axios.get(`${API_URL}/user/${userId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data.filter(task => task.dueDate === today);
  }

  async searchTasks(userId, keyword) {
    const response = await axios.get(`${API_URL}/user/${userId}/search?keyword=${keyword}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  // Subtask methods
  async getSubtasks(taskId) {
    const response = await axios.get(`${API_URL}/${taskId}/subtasks`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async createSubtask(taskId, subtaskData) {
    const response = await axios.post(`${API_URL}/${taskId}/subtasks`, subtaskData, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }

  async updateSubtask(taskId, subtaskId, subtaskData) {
    const response = await axios.put(`${API_URL}/${taskId}/subtasks/${subtaskId}`, subtaskData, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }

  async deleteSubtask(taskId, subtaskId) {
    const response = await axios.delete(`${API_URL}/${taskId}/subtasks/${subtaskId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async toggleSubtaskComplete(taskId, subtaskId) {
    const response = await axios.patch(`${API_URL}/${taskId}/subtasks/${subtaskId}/toggle`, {}, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  }

  async assignTask(taskId, assignedTo, assignedBy) {
    const response = await axios.patch(
      `${API_URL}/${taskId}/assign?assignedTo=${assignedTo}&assignedBy=${assignedBy}`,
      {},
      {
        headers: {
          ...authService.getAuthHeader(),
          'Content-Type': 'application/json'
        }
      }
    );
    return response.data;
  }

  async getAssignedTasks(userId) {
    const response = await axios.get(`${API_URL}/user/${userId}/assigned`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }
}

export default new TaskService();
