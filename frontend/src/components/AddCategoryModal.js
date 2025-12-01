import React, { useState } from 'react';
import './AddCategoryModal.css';
//Modal for creating new task categories with color selection and form validation
const AddCategoryModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    color: '#4CAF50'
  });

  const predefinedColors = [
    '#4CAF50', '#2196F3', '#FF9800', '#E91E63',
    '#9C27B0', '#00BCD4', '#FFC107', '#795548',
    '#607D8B', '#F44336', '#CDDC39', '#3F51B5'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim()) {
      onSave(formData);
      setFormData({ name: '', color: '#4CAF50' });
      onClose();
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', color: '#4CAF50' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay" onClick={handleCancel}></div>
      <div className="modal-container">
        <div className="modal-header">
          <h2>Add New List</h2>
          <button className="modal-close-btn" onClick={handleCancel}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>List Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter list name"
              className="form-input"
              autoFocus
              required
            />
          </div>

          <div className="form-group">
            <label>Choose Color</label>
            <div className="color-picker">
              {predefinedColors.map(color => (
                <div
                  key={color}
                  className={`color-option ${formData.color === color ? 'selected' : ''}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setFormData({ ...formData, color })}
                ></div>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={handleCancel} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Add List
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddCategoryModal;
