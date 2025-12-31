import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios'; // ← THIS IS THE MISSING IMPORT
import axiosInstance from '../config/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to fetch user profile (updated)
  const fetchUserProfile = async (token) => {
    try {
      console.log('🔵 Fetching user profile with token...');
      
      // Create a new axios instance for this request to ensure fresh headers
      const response = await axios.get('http://localhost:8000/api/accounts/profile/', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      console.log('🟢 User profile data:', response.data);
      return response.data;
    } catch (err) {
      console.error('🚨 Error fetching profile:', err);
      if (err.response?.status === 404) {
        console.warn('⚠️ Profile endpoint not found.');
      }
      return null;
    }
  };

  useEffect(() => {
    // Check if user is logged in on initial load
    const token = localStorage.getItem('access_token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        
        // Also fetch fresh profile data
        fetchUserProfile(token).then(profileData => {
          if (profileData) {
            const updatedUser = { ...parsedUser, ...profileData };
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
          }
        });
      } catch (err) {
        console.error('Error parsing user data:', err);
        logout();
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    setError(null);
    try {
      console.log('🔵 Attempting login...');
      
      // First, get the tokens
      const loginResponse = await axios.post('http://localhost:8000/api/accounts/login/', {
        username,
        password
      }, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('📦 Login response data:', loginResponse.data);

      const { access, refresh } = loginResponse.data;
      
      // Store tokens immediately
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      
      // Now fetch user profile with the new token
      let userProfile = null;
      try {
        userProfile = await fetchUserProfile(access);
      } catch (profileErr) {
        console.warn('Could not fetch profile:', profileErr);
      }
      
      // Combine user info
      const userInfo = { 
        username: username,
        access_token: access,
        refresh_token: refresh,
        ...(userProfile || {}) // Use profile data if available
      };
      
      console.log('👤 Final user info:', userInfo);
      localStorage.setItem('user', JSON.stringify(userInfo));
      setUser(userInfo);
      
      return { success: true };
    } catch (err) {
      console.error('🚨 Login error:', err);
      
      let errorMessage = 'Login failed. Please try again.';
      
      if (err.response) {
        const { data, status } = err.response;
        
        if (status === 401) {
          errorMessage = data.detail || 'Invalid username or password';
        } else if (status === 400) {
          errorMessage = data.detail || Object.values(data).join(', ');
        } else if (status === 404) {
          errorMessage = 'Login endpoint not found';
        } else if (status >= 500) {
          errorMessage = 'Server error. Please try again later.';
        }
      } else if (err.request) {
        errorMessage = 'Cannot connect to server. Please check your connection.';
      } else {
        errorMessage = err.message || 'An error occurred';
      }
      
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    setUser(null);
    setError(null);
  };

  const updateProfile = async (profileData) => {
    try {
      const token = localStorage.getItem('access_token');
      
      // For file uploads, use FormData
      let data = profileData;
      let headers = {
        'Authorization': `Bearer ${token}`,
      };
      
      if (profileData.profile_picture instanceof File) {
        const formData = new FormData();
        Object.keys(profileData).forEach(key => {
          if (profileData[key] !== undefined && profileData[key] !== null) {
            formData.append(key, profileData[key]);
          }
        });
        data = formData;
        // Don't set Content-Type for FormData
        delete headers['Content-Type'];
      } else {
        headers['Content-Type'] = 'application/json';
      }
      
      const response = await axios.put('http://localhost:8000/api/accounts/profile/', data, { headers });
      
      // Update local user state
      if (response.data) {
        const updatedUser = { ...user, ...response.data };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
      
      return { success: true, data: response.data };
    } catch (err) {
      console.error('Update profile error:', err);
      return { 
        success: false, 
        error: err.response?.data || err.message 
      };
    }
  };

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    updateProfile,
    isAuthenticated: !!user && !!localStorage.getItem('access_token')
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};