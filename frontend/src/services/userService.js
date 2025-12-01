import axios from 'axios';
import authService from './authService';
//API calls for user management (admin features)
const API_URL = 'http://localhost:8082/api/auth';

class UserService {
  async getAllUsers() {
    const response = await axios.get(`${API_URL}/users`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async updateUserRole(userId, role) {
    const response = await axios.put(`${API_URL}/users/${userId}/role`, role, {
      headers: {
        ...authService.getAuthHeader(),
        'Content-Type': 'text/plain'
      }
    });
    return response.data;
  }

  async getUserProfile(userId) {
    const response = await axios.get(`${API_URL}/profile/${userId}`, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }

  async createUser(userData) {
    const response = await axios.post(`${API_URL}/users/create`, userData, {
      headers: authService.getAuthHeader()
    });
    return response.data;
  }
}

export default new UserService();
