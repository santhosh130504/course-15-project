import React, { useState, useEffect } from 'react';
import './TaskDetailSidebar.css';
import userService from '../services/userService';
import taskService from '../services/taskService';
import { useAuth } from '../context/AuthContext';
//Sliding panel for creating/editing tasks with form validation. Provides different 
// layouts for create vs edit modes
const TaskDetailSidebar = ({ task, isOpen, onClose, onSave, onDelete, tags }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    dueDate: '',
    priority: 'MEDIUM',
    status: 'PENDING'
  });

  const [users, setUsers] = useState([]);
  const [ownerInfo, setOwnerInfo] = useState(null);
  const [assigneeInfo, setAssigneeInfo] = useState(null);

  // Get today's date in YYYY-MM-DD format for min attribute
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  useEffect(() => {
    if (isOpen) {
      if (task) {
        setFormData({
          title: task.title || '',
          description: task.description || '',
          startDate: task.startDate || '',
          dueDate: task.dueDate || '',
          priority: task.priority || 'MEDIUM',
          status: task.status || 'PENDING'
        });

        // Load owner and assignee information
        const loadUserInfo = async () => {
          try {
            // Load owner info
            if (task.userId && task.userId !== user?.userId) {
              const owner = await userService.getUserProfile(task.userId);
              setOwnerInfo(owner);
            } else {
              setOwnerInfo(null);
            }

            // Load assignee info
            if (task.assignedTo && task.assignedTo !== user?.userId) {
              const assignee = await userService.getUserProfile(task.assignedTo);
              setAssigneeInfo(assignee);
            } else {
              setAssigneeInfo(null);
            }
          } catch (err) {
            console.error('Error loading user info:', err);
          }
        };

        loadUserInfo();
      } else {
        // Reset form for new task - ensure completely clean slate
        setFormData({
          title: '',
          description: '',
          startDate: '',
          dueDate: '',
          priority: 'MEDIUM',
          status: 'PENDING'
        });
        setOwnerInfo(null);
        setAssigneeInfo(null);
      }
    }
  }, [task, user, isOpen]);

  useEffect(() => {
    // Load users for assignment dropdown (only for admins)
    const loadUsers = async () => {
      try {
        if (user?.role === 'ADMIN') {
          const allUsers = await userService.getAllUsers();
          setUsers(allUsers);
        }
      } catch (err) {
        console.error('Error loading users:', err);
      }
    };
    if (isOpen) {
      loadUsers();
    }
  }, [isOpen, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    // Validate task title
    if (!formData.title || formData.title.trim() === '') {
      alert('Task title is required');
      return;
    }

    // Check if title is only numbers
    if (/^\d+$/.test(formData.title.trim())) {
      alert('Task title cannot be only numbers. Please include at least one letter.');
      return;
    }

    try {
      // First save the regular task data
      await onSave(formData);

      // If assignment changed, update it
      if (task && formData.assignedTo && formData.assignedTo !== task.assignedTo) {
        await taskService.assignTask(task.id, formData.assignedTo, user.userId);
      }
    } catch (err) {
      console.error('Error saving task:', err);

      // Check if it's a task limit error
      if (err.response?.data?.message?.includes('Task limit reached')) {
        alert('⚠️ Task Limit Reached!\n\n' + err.response.data.message);
      } else {
        alert('Failed to save task. Please try again.');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="sidebar-overlay" onClick={onClose}></div>
      <div className={`task-detail-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">Task:</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="sidebar-content">
          <div className="form-group">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Task title"
              className="task-title-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add description..."
              className="task-description-textarea"
              rows="4"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className={`priority-select priority-${formData.priority?.toLowerCase()}`}
            >
              <option value="HIGH">🔴 High Priority</option>
              <option value="MEDIUM">🟡 Medium Priority</option>
              <option value="LOW">🟢 Low Priority</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Start date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="form-input"
              min={getTodayDate()}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Due date</label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="form-input"
              min={formData.startDate || getTodayDate()}
            />
          </div>

          {/* Only show Status field when editing existing task */}
          {task && (
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-select"
              >
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          {task ? (
            // Editing existing task - show Archive and Save
            <>
              <button className="delete-task-btn" onClick={() => onDelete(task.id)}>
                📦 Archive Task
              </button>
              <button className="save-task-btn" onClick={handleSave}>
                💾 Save changes
              </button>
            </>
          ) : (
            // Creating new task - show Cancel and Create
            <>
              <button className="cancel-task-btn" onClick={onClose}>
                ✖️ Cancel
              </button>
              <button className="create-task-btn" onClick={handleSave}>
                ➕ Create Task
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default TaskDetailSidebar;