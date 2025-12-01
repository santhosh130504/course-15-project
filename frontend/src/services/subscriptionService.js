import axios from 'axios';
//Handles subscription activation and status checking
const USER_SERVICE_URL = 'http://localhost:8082/api/auth';

const subscriptionService = {
  // Activate subscription for a user
  activateSubscription: async (userId) => {
    try {
      const response = await axios.post(`${USER_SERVICE_URL}/subscription/activate/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error activating subscription:', error);
      throw error;
    }
  },

  // Get subscription status
  getSubscriptionStatus: async (userId) => {
    try {
      const response = await axios.get(`${USER_SERVICE_URL}/subscription/status/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error getting subscription status:', error);
      throw error;
    }
  },

  // Calculate days remaining
  getDaysRemaining: (subscriptionEndDate) => {
    if (!subscriptionEndDate) return 0;

    const endDate = new Date(subscriptionEndDate);
    const now = new Date();
    const diffTime = endDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays > 0 ? diffDays : 0;
  },

  // Format date for display
  formatDate: (date) => {
    if (!date) return 'N/A';

    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-IN', options);
  }
};

export default subscriptionService;