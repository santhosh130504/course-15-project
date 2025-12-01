import axios from 'axios';
import authService from './authService';
//API calls for tag operations
const API_URL = 'http://localhost:8081/api/tags';

class TagService {
  async getAllTags(userId) {
    const response = await axios.get(`${API_URL}/user/${userId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async createTag(tagData) {
    const response = await axios.post(API_URL, tagData, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async updateTag(tagId, tagData) {
    const response = await axios.put(`${API_URL}/${tagId}`, tagData, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async deleteTag(tagId) {
    const response = await axios.delete(`${API_URL}/${tagId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async getTagsForTask(taskId) {
    const response = await axios.get(`${API_URL}/task/${taskId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async addTagToTask(tagId, taskId) {
    const response = await axios.post(`${API_URL}/${tagId}/tasks/${taskId}`, {}, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async removeTagFromTask(tagId, taskId) {
    const response = await axios.delete(`${API_URL}/${tagId}/tasks/${taskId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }
}

export default new TagService();
