import React, { useState } from 'react';
import ProfileImageUpload from './ProfileImageUpload';
import axios from 'axios';
import './ProfileImageModal.css';
//Modal component for updating user profile pictures. Integrates with image upload 
// and cropping functionality.
const ProfileImageModal = ({ isOpen, onClose, user, onImageUpdated }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [profileImage, setProfileImage] = useState(user?.profileImage || null);

  const handleImageChange = (imageData) => {
    setProfileImage(imageData);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await axios.put(
        `http://localhost:8082/api/auth/profile/${user.userId}/image`,
        { profileImage },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      // Call the callback to update parent component
      if (onImageUpdated) {
        onImageUpdated(response.data.profileImage);
      }

      onClose();
    } catch (err) {
      console.error('Error updating profile image:', err);
      setError(err.response?.data || 'Failed to update profile image');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="profile-modal-overlay" onClick={onClose}></div>
      <div className="profile-image-modal">
        <div className="profile-modal-header">
          <h2>Update Profile Photo</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="profile-modal-content">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <ProfileImageUpload
            onImageChange={handleImageChange}
            initialImage={profileImage}
          />

          <div className="profile-modal-actions">
            <button
              className="cancel-btn"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              className="save-btn"
              onClick={handleSave}
              disabled={loading || !profileImage}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileImageModal;