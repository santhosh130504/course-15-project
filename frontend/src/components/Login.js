import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';
//Split-screen authentication page with branded graphics and form validation for user login
function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const validateField = (name, value) => {
    let error = '';

    switch(name) {
      case 'username':
        if (!value) {
          error = 'Username is required';
        } else if (value.length < 3) {
          error = 'Username must be at least 3 characters';
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password is required';
        } else if (value.length < 6) {
          error = 'Password must be at least 6 characters';
        }
        break;

      default:
        break;
    }

    return error;
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    const error = validateField('username', value);
    setValidationErrors({
      ...validationErrors,
      username: error
    });
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    const error = validateField('password', value);
    setValidationErrors({
      ...validationErrors,
      password: error
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate all fields
    const errors = {
      username: validateField('username', username),
      password: validateField('password', password)
    };

    if (errors.username || errors.password) {
      setValidationErrors(errors);
      setError('Please fix the errors above');
      return;
    }

    setLoading(true);

    try {
      await login(username, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-split">
        {/* Left Side - Graphics */}
        <div className="login-graphics">
          <div className="graphics-content">
            <div className="brand-section">
              <div className="brand-logo">✓</div>
              <h1 className="brand-name">ToDo Tracker</h1>
              <p className="brand-tagline">Organize your life, one task at a time</p>
            </div>

            <div className="checklist-graphic">
              <div className="checklist-item done">
                <div className="check-circle">✓</div>
                <div className="check-text">Manage your tasks</div>
              </div>
              <div className="checklist-item done">
                <div className="check-circle">✓</div>
                <div className="check-text">Set priorities</div>
              </div>
              <div className="checklist-item">
                <div className="check-circle"></div>
                <div className="check-text">Stay organized</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-side">
          <div className="login-box">
            <h2>Welcome Back</h2>
            <p className="login-subtitle">Sign in to your account</p>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Username:</label>
                <input
                  type="text"
                  value={username}
                  onChange={handleUsernameChange}
                  required
                  disabled={loading}
                  placeholder="Enter your username"
                  className={validationErrors.username ? 'input-error' : ''}
                />
                {validationErrors.username && (
                  <span className="field-error">{validationErrors.username}</span>
                )}
              </div>
              <div className="form-group">
                <label>Password:</label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={handlePasswordChange}
                  required
                  disabled={loading}
                  placeholder="Enter your password"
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
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
              <p className="register-link">
                Don't have an account? <Link to="/register">Create one</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
