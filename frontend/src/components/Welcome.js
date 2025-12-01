import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Welcome.css';
//Landing page with organic-themed branding and geometric design. Includes 
// authentication routing and responsive layout.
const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <div className="welcome-left">
          <div className="brand-section">
            <h1 className="brand-title">Organic<br/>Mind</h1>
            <div className="brand-shapes">
              <div className="shape leaf-1"></div>
              <div className="shape circle-1"></div>
              <div className="shape leaf-2"></div>
              <div className="shape pear-shape"></div>
              <div className="shape circle-2"></div>
              <div className="shape line-1"></div>
              <div className="shape dot-1"></div>
              <div className="shape dot-2"></div>
              <div className="shape dot-3"></div>
              <div className="shape line-2"></div>
            </div>
          </div>
        </div>

        <div className="welcome-right">
          <h2 className="welcome-heading">Productive Mind</h2>
          <p className="welcome-description">
            With only the features you need, Organic Mind is customized
            for individuals seeking a stress-free way to stay focused on
            their goals, projects, and tasks.
          </p>
          <button
            className="get-started-btn"
            onClick={() => navigate('/register')}
          >
            Get Started
          </button>
          <p className="signin-link">
            Already have an account? <span onClick={() => navigate('/login')}>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
