import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProfileImageModal from './ProfileImageModal';
import './Sidebar.css';
//Navigation panel with user profile, view switching, and app settings. Includes 
// profile image modal and responsive mobile design.
const Sidebar = ({ activeView, onViewChange, tags, taskCounts }) => {
  const navigate = useNavigate();
  const { user, logout, updateUserProfileImage } = useAuth();
  const [showProfileImageModal, setShowProfileImageModal] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const taskViews = [
    { id: 'kanban-board', label: 'Board View', icon: '📋', count: null },
    { id: 'sticky-wall', label: 'Sticky Wall', icon: '📝', count: null },
    { id: 'calendar', label: 'Calendar', icon: '📅', count: null },
    { id: 'archive', label: 'Archive', icon: '📦', count: null }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3 className="sidebar-title">My todo Tracker</h3>
      </div>

      {user && (
        <div className="user-profile">
          <div
            className="user-avatar"
            onClick={() => setShowProfileImageModal(true)}
            title="Click to change profile photo"
          >
            {user.profileImage ? (
              <img src={user.profileImage} alt={user.username} className="profile-avatar-image" />
            ) : (
              user.username?.charAt(0).toUpperCase() || 'U'
            )}
          </div>
          <div className="user-info">
            <div className="user-name">{user.username}</div>
          </div>
        </div>
      )}

      <div className="sidebar-section">
        <h4 className="section-label">TASKS</h4>
        {taskViews.map(view => (
          <div
            key={view.id}
            className={`sidebar-item ${activeView === view.id ? 'active' : ''}`}
            onClick={() => onViewChange(view.id)}
          >
            <span className="item-icon">{view.icon}</span>
            <span className="item-label">{view.label}</span>
            {view.count !== null && <span className="item-count">{view.count}</span>}
          </div>
        ))}
      </div>

      {tags && tags.length > 0 && (
        <div className="sidebar-section">
          <h4 className="section-label">TAGS</h4>
          {tags.map(tag => (
            <div
              key={tag.id}
              className="tag-item"
              style={{ backgroundColor: tag.color }}
            >
              {tag.name}
            </div>
          ))}
        </div>
      )}

      <div className="sidebar-footer">
        {user?.role === 'ADMIN' && (
          <div className="sidebar-item" onClick={() => navigate('/admin')}>
            <span className="item-icon">👨‍💼</span>
            <span className="item-label">Admin Panel</span>
          </div>
        )}
        <div className="sidebar-item" onClick={() => navigate('/settings/notifications')}>
          <span className="item-icon">🔔</span>
          <span className="item-label">Notifications</span>
        </div>
        <div className="sidebar-item" onClick={handleLogout}>
          <span className="item-icon">🚪</span>
          <span className="item-label">Sign out</span>
        </div>
      </div>

      <ProfileImageModal
        isOpen={showProfileImageModal}
        onClose={() => setShowProfileImageModal(false)}
        user={user}
        onImageUpdated={updateUserProfileImage}
      />
    </div>
  );
};

export default Sidebar;