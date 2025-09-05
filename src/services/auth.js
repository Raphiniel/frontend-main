import api from './api';

export const authService = {
  login: async (username, password) => {
    try {
      console.log('Attempting login with:', { username });
      
      const response = await api.post('/auth/login', { 
        username, 
        password 
      });
      
      const { user, access, refresh } = response.data;
      
      // Store tokens and user data
      localStorage.setItem('accessToken', access);
      localStorage.setItem('refreshToken', refresh);
      localStorage.setItem('user', JSON.stringify(user));
      
      console.log('Login successful for user:', user.username);
      return user;
      
    } catch (error) {
      console.error('Login error:', error);
      
      let errorMessage = 'Login failed';
      if (error.response) {
        if (error.response.data.error) {
          errorMessage = error.response.data.error;
        } else if (error.response.data.detail) {
          errorMessage = error.response.data.detail;
        } else {
          errorMessage = JSON.stringify(error.response.data);
        }
      } else if (error.request) {
        errorMessage = 'No response from server. Please check your connection.';
      }
      
      throw new Error(errorMessage);
    }
  },
  
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    console.log('User logged out');
  },
  
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
  
  getAccessToken: () => {
    return localStorage.getItem('accessToken');
  },
  
  isAuthenticated: () => {
    return !!localStorage.getItem('accessToken');
  },
  
  refreshToken: async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      
      const response = await api.post('/auth/refresh', { 
        refresh: refreshToken 
      });
      
      const { access } = response.data;
      localStorage.setItem('accessToken', access);
      return access;
      
    } catch (error) {
      console.error('Token refresh failed:', error);
      authService.logout();
      throw error;
    }
  },

  testCors: async () => {
    try {
      const response = await api.get('/auth/debug/cors');
      console.log('CORS test successful:', response.data);
      return response.data;
    } catch (error) {
      console.error('CORS test failed:', error);
      throw error;
    }
  },

  createTestUser: async () => {
    try {
      const response = await api.post('/auth/debug/register-test');
      console.log('Test user creation:', response.data);
      return response.data;
    } catch (error) {
      console.error('Test user creation failed:', error);
      throw error;
    }
  },

  listUsers: async () => {
    try {
      const response = await api.get('/auth/debug/users');
      console.log('Users list:', response.data);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch users:', error);
      throw error;
    }
  }
};