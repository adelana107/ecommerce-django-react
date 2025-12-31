import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../config/axios';
import './Profile.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    phone: '',
    address: '',
    profile_picture: null
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [previewImage, setPreviewImage] = useState('');

  // Fetch user profile on component mount
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get('profile/');
      const data = response.data;
      
      setProfile({
        first_name: data.first_name || '',
        last_name: data.last_name || '',
        username: data.username || '',
        email: data.email || '',
        phone: data.phone || '',
        address: data.address || '',
        profile_picture: data.profile_picture || null
      });
      
      if (data.profile_picture) {
        setPreviewImage(`http://localhost:8000${data.profile_picture}`);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      } else if (err.response?.status === 404) {
        setError('Profile endpoint not found. Check Django URLs.');
      } else {
        setError('Failed to load profile');
      }
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
    setSuccess('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile(prev => ({
        ...prev,
        profile_picture: file
      }));
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // HERE IS THE handleSubmit FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      
      // Append all fields to FormData
      formData.append('first_name', profile.first_name);
      formData.append('last_name', profile.last_name);
      formData.append('username', profile.username);
      formData.append('email', profile.email);
      formData.append('phone', profile.phone);
      formData.append('address', profile.address);
      
      if (profile.profile_picture instanceof File) {
        formData.append('profile_picture', profile.profile_picture);
      }

      const response = await axiosInstance.put('profile/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setSuccess('Profile updated successfully!');
      
      // Update user info in localStorage
      const updatedUser = {
        ...user,
        username: profile.username,
        first_name: profile.first_name,
        last_name: profile.last_name
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Refresh page after 2 seconds
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error('Error updating profile:', err);
      
      // Handle validation errors
      if (err.response?.data) {
        const errorData = err.response.data;
        if (errorData.username) {
          setError(`Username: ${errorData.username.join(' ')}`);
        } else if (errorData.email) {
          setError(`Email: ${errorData.email.join(' ')}`);
        } else if (errorData.phone) {
          setError(`Phone: ${errorData.phone.join(' ')}`);
        } else {
          setError(errorData.detail || errorData.message || 'Failed to update profile');
        }
      } else {
        setError('Network error. Please try again.');
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your account information</p>
      </div>

      <div className="profile-content">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="profile-section">
            <h2>Profile Picture</h2>
            <div className="profile-picture-section">
              <div className="profile-picture-container">
                {previewImage ? (
                  <img 
                    src={previewImage} 
                    alt="Profile" 
                    className="profile-picture"
                  />
                ) : (
                  <div className="profile-picture-placeholder">
                    {profile.first_name?.charAt(0) || 'U'}
                  </div>
                )}
              </div>
              
              <div className="upload-controls">
                <label htmlFor="profile-picture" className="upload-btn">
                  Upload New Photo
                </label>
                <input
                  type="file"
                  id="profile-picture"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="file-input"
                />
                <p className="upload-hint">
                  Recommended: Square image, at least 400x400 pixels
                </p>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h2>Personal Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="first_name">First Name *</label>
                <input
                  type="text"
                  id="first_name"
                  name="first_name"
                  value={profile.first_name}
                  onChange={handleChange}
                  required
                  disabled={saving}
                />
              </div>

              <div className="form-group">
                <label htmlFor="last_name">Last Name *</label>
                <input
                  type="text"
                  id="last_name"
                  name="last_name"
                  value={profile.last_name}
                  onChange={handleChange}
                  required
                  disabled={saving}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="username">Username *</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={profile.username}
                  onChange={handleChange}
                  required
                  disabled={saving}
                />
                <small className="input-help">This will be your public username</small>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  required
                  disabled={saving}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="+1234567890"
                  disabled={saving}
                />
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h2>Shipping Address</h2>
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                value={profile.address}
                onChange={handleChange}
                rows="4"
                placeholder="Enter your full address"
                disabled={saving}
              />
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="save-btn"
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="spinner small"></span>
                  Saving...
                </>
              ) : 'Save Changes'}
            </button>
            
            <button 
              type="button" 
              className="cancel-btn"
              onClick={() => window.history.back()}
              disabled={saving}
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="account-section">
          <h2>Account Security</h2>
          <div className="security-actions">
            <button className="security-btn">
              Change Password
            </button>
            <button className="security-btn logout" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;