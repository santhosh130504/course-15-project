import axios from 'axios';
import authService from './authService';
//API calls for category management
const API_URL = 'http://localhost:8081/api/categories';

class CategoryService {
  async getAllCategories(userId) {
    const response = await axios.get(`${API_URL}/user/${userId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async createCategory(categoryData) {
    const response = await axios.post(API_URL, categoryData, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async updateCategory(categoryId, categoryData) {
    const response = await axios.put(`${API_URL}/${categoryId}`, categoryData, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async deleteCategory(categoryId) {
    const response = await axios.delete(`${API_URL}/${categoryId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async getCategoryById(categoryId) {
    const response = await axios.get(`${API_URL}/${categoryId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }
}

export default new CategoryService();
