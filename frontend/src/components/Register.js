import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProfileImageUpload from './ProfileImageUpload';
import './Register.css';
//User registration form with comprehensive validation and profile image 
// upload. Handles real-time field validation and error display.
function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    profileImage: null
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const validateField = (name, value) => {
    let error = '';

    switch(name) {
      case 'firstName':
      case 'lastName':
        if (value && !/^[a-zA-Z\s-]+$/.test(value)) {
          error = 'Name can only contain letters, spaces, and hyphens';
        } else if (value && value.length < 2) {
          error = 'Name must be at least 2 characters';
        }
        break;

      case 'username':
        if (!value) {
          error = 'Username is required';
        } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
          error = 'Username can only contain letters, numbers, and underscores';
        } else if (!/[a-zA-Z]/.test(value)) {
          error = 'Username must contain at least one letter';
        } else if (value.length < 3) {
          error = 'Username must be at least 3 characters';
        } else if (value.length > 20) {
          error = 'Username must be less than 20 characters';
        }
        break;

      case 'email':
        if (!value) {
          error = 'Email is required';
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
          error = 'Please enter a valid email address';
        } else if (/^\d+@\d+\.\w+$/.test(value)) {
          // Check if email is only numbers like 123@123.com
          error = 'Please enter a valid email (e.g., yourname@gmail.com)';
        } else {
          // Check for common valid domains
          const domain = value.split('@')[1]?.toLowerCase();
          const validDomains = [
            'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com',
            'icloud.com', 'live.com', 'msn.com', 'aol.com',
            'protonmail.com', 'zoho.com', 'mail.com', 'yandex.com'
          ];

          const isValidDomain = validDomains.some(valid =>
            domain === valid || domain?.endsWith('.' + valid)
          ) || domain?.endsWith('.edu') || domain?.endsWith('.ac.in');

          if (!isValidDomain) {
            error = 'Please use a valid email provider (Gmail, Yahoo, Outlook, etc.)';
          }
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password is required';
        } else if (value.length < 6) {
          error = 'Password must be at least 6 characters';
        } else if (!/(?=.*[a-z])/.test(value)) {
          error = 'Password must contain at least one lowercase letter';
        } else if (!/(?=.*[A-Z])/.test(value)) {
          error = 'Password must contain at least one uppercase letter';
        } else if (!/(?=.*\d)/.test(value)) {
          error = 'Password must contain at least one number';
        } else if (!/(?=.*[@$!%*?&#])/.test(value)) {
          error = 'Password must contain at least one special character (@$!%*?&#)';
        }
        break;

      default:
        break;
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // Validate on change
    const error = validateField(name, value);
    setValidationErrors({
      ...validationErrors,
      [name]: error
    });
  };

  const handleProfileImageChange = (imageData) => {
    setFormData({
      ...formData,
      profileImage: imageData
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate all fields
    const errors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) errors[key] = error;
    });

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      setError('Please fix the errors above');
      return;
    }

    setLoading(true);

    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-split">
        {/* Left Side - Graphics */}
        <div className="register-graphics">
          <div className="graphics-content">
            <div className="brand-section">
              <div className="brand-logo">✓</div>
              <h1 className="brand-name">ToDo Tracker</h1>
              <p className="brand-tagline">Start organizing your life today</p>
            </div>

            <div className="checklist-graphic">
              <div className="checklist-item">
                <div className="check-circle">1</div>
                <div className="check-text">Create your account</div>
              </div>
              <div className="checklist-item">
                <div className="check-circle">2</div>
                <div className="check-text">Add your first tasks</div>
              </div>
              <div className="checklist-item">
                <div className="check-circle">3</div>
                <div className="check-text">Get things done!</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Register Form */}
        <div className="register-form-side">
          <div className="register-box">
            <h2>Create Account</h2>
            <p className="register-subtitle">Get started with your free account</p>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="optional-section">
                <label className="optional-label">Profile Photo (Optional)</label>
                <ProfileImageUpload
                  onImageChange={handleProfileImageChange}
                  initialImage={formData.profileImage}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name:</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="First name"
                    className={validationErrors.firstName ? 'input-error' : ''}
                  />
                  {validationErrors.firstName && (
                    <span className="field-error">{validationErrors.firstName}</span>
                  )}
                </div>
                <div className="form-group">
                  <label>Last Name:</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="Last name"
                    className={validationErrors.lastName ? 'input-error' : ''}
                  />
                  {validationErrors.lastName && (
                    <span className="field-error">{validationErrors.lastName}</span>
                  )}
                </div>
              </div>
              <div className="form-group">
                <label>Username:</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  placeholder="Choose a username"
                  className={validationErrors.username ? 'input-error' : ''}
                />
                {validationErrors.username && (
                  <span className="field-error">{validationErrors.username}</span>
                )}
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  placeholder="your.email@example.com"
                  className={validationErrors.email ? 'input-error' : ''}
                />
                {validationErrors.email && (
                  <span className="field-error">{validationErrors.email}</span>
                )}
              </div>
              <div className="form-group">
                <label>Password:</label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  placeholder="Create a password"
                  className={validationErrors.password ? 'input-error' : ''}
                />
                <span
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </span>
                {validationErrors.password && (
                  <span className="field-error">{validationErrors.password}</span>
                )}
              </div>
              <button type="submit" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
              <p className="login-link">
                Already have an account? <span onClick={() => navigate('/login')}>Sign in here</span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;