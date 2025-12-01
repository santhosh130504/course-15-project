import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';
// Marketing homepage with hero section, feature highlights, 
// and call-to-action for user registration.
function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="logo">
          <span className="logo-icon">✓</span>
          <span className="logo-text">ToDo Tracker</span>
        </div>
        <div className="header-actions">
          <button className="btn-login" onClick={() => navigate('/login')}>
            Login
          </button>
          <button className="btn-signup" onClick={() => navigate('/register')}>
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="decorative-clouds">
          <div className="cloud cloud-1"></div>
          <div className="cloud cloud-2"></div>
          <div className="cloud cloud-3"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            TO-DO
            <br />
            <span className="title-accent">LIST</span>
          </h1>
          <p className="hero-subtitle">
            Organize your tasks, achieve your goals, and boost your productivity
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => navigate('/register')}>
              Get Started
            </button>
          </div>
          <div className="hero-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>

        <div className="hero-graphic">
          <div className="illustration-container">
            <div className="giant-checklist">
              <div className="checklist-item checked">
                <div className="check-box">✓</div>
                <div className="check-line"></div>
              </div>
              <div className="checklist-item checked">
                <div className="check-box">✓</div>
                <div className="check-line"></div>
              </div>
              <div className="checklist-item">
                <div className="check-box"></div>
                <div className="check-line"></div>
              </div>
            </div>
            <div className="illustration-people">
              <div className="person person-1"></div>
              <div className="person person-2"></div>
              <div className="person person-3"></div>
            </div>
            <div className="decoration-pencil"></div>
            <div className="decoration-magnifier"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Everything You Need to Stay Organized</h2>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Simple Task Management</h3>
            <p>Create, organize, and complete tasks with ease. No complexity, just results.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Priority Levels</h3>
            <p>Set priorities to focus on what matters most. High, medium, or low - you choose.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📂</div>
            <h3>Custom Categories</h3>
            <p>Organize tasks into custom lists. Work, personal, or anything you need.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Due Dates</h3>
            <p>Never miss a deadline. Set due dates and get reminders.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✉️</div>
            <h3>Email Notifications</h3>
            <p>Stay updated with email notifications for important tasks and deadlines.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📦</div>
            <h3>Archive Completed</h3>
            <p>Keep your workspace clean. Archive completed tasks while keeping records.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Get Organized?</h2>
          <p>Start managing your tasks effectively today. Free for up to 5 tasks!</p>
          <button className="btn-cta" onClick={() => navigate('/register')}>
            Start Free Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-icon">✓</span>
            <span className="logo-text">ToDo Tracker</span>
          </div>
          <p className="footer-text">Simple task management for productive people.</p>
          <p className="footer-copy">&copy; 2025 ToDo Tracker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
