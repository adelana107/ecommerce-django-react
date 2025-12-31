import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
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
    profile_picture: null,
    is_email_verified: false,
    date_joined: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
        profile_picture: data.profile_picture || null,
        is_email_verified: data.is_email_verified || false,
        date_joined: data.date_joined || ''
      });
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      } else if (err.response?.status === 404) {
        setError('Profile endpoint not found.');
      } else {
        setError('Failed to load profile');
      }
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
        <p>View and manage your account information</p>
      </div>

      <div className="profile-content">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="profile-card">
          {/* Profile Picture Section */}
          <div className="profile-section">
            <div className="profile-picture-display">
              <div className="profile-picture-container">
                {profile.profile_picture ? (
                  <img 
                    src={`http://localhost:8000${profile.profile_picture}`} 
                    alt="Profile" 
                    className="profile-picture"
                  />
                ) : (
                  <div className="profile-picture-placeholder">
                    {profile.first_name?.charAt(0) || profile.username?.charAt(0) || 'U'}
                  </div>
                )}
              </div>
              <div className="profile-name">
                <h2>{profile.first_name} {profile.last_name}</h2>
                <p className="username">@{profile.username}</p>
              </div>
            </div>
          </div>

          {/* Personal Information Section */}
          <div className="profile-section">
            <h2>Personal Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">First Name</span>
                <span className="info-value">{profile.first_name || 'Not set'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Last Name</span>
                <span className="info-value">{profile.last_name || 'Not set'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Username</span>
                <span className="info-value">@{profile.username}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">
                  {profile.email}
                  {profile.is_email_verified ? (
                    <span className="verified-badge">✓ Verified</span>
                  ) : (
                    <span className="not-verified-badge">✗ Not Verified</span>
                  )}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Phone</span>
                <span className="info-value">{profile.phone || 'Not set'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Member Since</span>
                <span className="info-value">{formatDate(profile.date_joined)}</span>
              </div>
            </div>
          </div>

          {/* Address Section */}
          {profile.address && (
            <div className="profile-section">
              <h2>Shipping Address</h2>
              <div className="address-card">
                <div className="address-content">
                  <p>{profile.address}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="profile-actions">
            <Link to="/UpdateProfile" className="action-btn primary">
              Edit Profile
            </Link>
            <button className="action-btn secondary">
              Change Password
            </button>
            <button className="action-btn danger" onClick={logout}>
              Logout
            </button>
          </div>
        </div>

        {/* Account Summary */}
        <div className="account-summary">
          <h2>Account Summary</h2>
          <div className="summary-grid">
            <div className="summary-card">
              <div className="summary-icon">🛒</div>
              <div className="summary-content">
                <h3>Orders</h3>
                <p className="summary-number">0</p>
                <p className="summary-text">Total Orders</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">❤️</div>
              <div className="summary-content">
                <h3>Wishlist</h3>
                <p className="summary-number">0</p>
                <p className="summary-text">Saved Items</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">📦</div>
              <div className="summary-content">
                <h3>Deliveries</h3>
                <p className="summary-number">0</p>
                <p className="summary-text">Pending</p>
              </div>
            </div>
            <div className="summary-card">
              <div className="summary-icon">⭐</div>
              <div className="summary-content">
                <h3>Reviews</h3>
                <p className="summary-number">0</p>
                <p className="summary-text">Given</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;