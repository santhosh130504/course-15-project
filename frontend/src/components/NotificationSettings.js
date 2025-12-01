import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';
import axios from 'axios';
import authService from '../services/authService';
import taskService from '../services/taskService';
import categoryService from '../services/categoryService';
import tagService from '../services/tagService';
import './Dashboard.css';
import './NotificationSettings.css';
//User preferences panel for configuring email, in-app,
//  and reminder notifications with toggle controls.
const NotificationSettings = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [preferences, setPreferences] = useState({
    emailEnabled: true,
    dailyReminderEnabled: true,
    dailyReminderTime: '09:00',
    deadlineTodayEnabled: true,
    deadlineTomorrowEnabled: true,
    overdueReminderEnabled: true,
    taskAssignedEnabled: true,
    priorityChangedEnabled: true,
    taskCompletedEnabled: false,
    sendSummaryEmail: false,
    summaryEmailTime: '08:00'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadPreferences();
    if (user && user.userId) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    try {
      const [tasksData, categoriesData, tagsData] = await Promise.all([
        taskService.getAllTasks(user.userId),
        categoryService.getAllCategories(user.userId).catch(() => []),
        tagService.getAllTags(user.userId).catch(() => [])
      ]);

      const categoriesWithCounts = categoriesData.map(category => ({
        ...category,
        taskCount: tasksData.filter(task => task.categoryId === category.id).length
      }));

      setTasks(tasksData);
      setCategories(categoriesWithCounts);
      setTags(tagsData);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    }
  };

  const calculateTaskCounts = () => {
    // Use local date to avoid timezone issues
    const getLocalDateString = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = getLocalDateString(today);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = getLocalDateString(tomorrow);

    const endOfWeek = new Date(today);
    endOfWeek.setDate(endOfWeek.getDate() + 7);

    const todayCount = tasks.filter(task => task.dueDate === todayStr).length;
    const tomorrowCount = tasks.filter(task => task.dueDate === tomorrowStr).length;
    const thisWeekCount = tasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      return taskDate > tomorrow && taskDate <= endOfWeek;
    }).length;
    const upcomingCount = todayCount + tomorrowCount + thisWeekCount;

    const assignedCount = tasks.filter(task => task.assignedTo === user?.userId).length;

    return {
      upcoming: upcomingCount,
      assigned: assignedCount
    };
  };

  const taskCounts = calculateTaskCounts();

  const loadPreferences = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `http://localhost:8082/api/auth/notifications/preferences/${user.userId}`,
        { headers: authService.getAuthHeader() }
      );

      // Convert LocalTime to HH:MM format
      const prefs = response.data;
      if (prefs.dailyReminderTime) {
        const time = prefs.dailyReminderTime;
        if (typeof time === 'object') {
          prefs.dailyReminderTime = `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}`;
        }
      }
      if (prefs.summaryEmailTime) {
        const time = prefs.summaryEmailTime;
        if (typeof time === 'object') {
          prefs.summaryEmailTime = `${String(time.hour).padStart(2, '0')}:${String(time.minute).padStart(2, '0')}`;
        }
      }

      setPreferences(prefs);
    } catch (err) {
      console.error('Error loading preferences:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target;
    setPreferences(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage('');

      // Convert time strings to LocalTime format
      const prefsToSave = { ...preferences };
      if (prefsToSave.dailyReminderTime) {
        const [hour, minute] = prefsToSave.dailyReminderTime.split(':');
        prefsToSave.dailyReminderTime = { hour: parseInt(hour), minute: parseInt(minute) };
      }
      if (prefsToSave.summaryEmailTime) {
        const [hour, minute] = prefsToSave.summaryEmailTime.split(':');
        prefsToSave.summaryEmailTime = { hour: parseInt(hour), minute: parseInt(minute) };
      }

      await axios.put(
        `http://localhost:8082/api/auth/notifications/preferences/${user.userId}`,
        prefsToSave,
        { headers: authService.getAuthHeader() }
      );

      setMessage('✅ Notification preferences saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error saving preferences:', err);
      setMessage('❌ Failed to save preferences');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset all notification preferences to defaults?')) {
      return;
    }

    try {
      setSaving(true);
      setMessage('');

      await axios.post(
        `http://localhost:8082/api/auth/notifications/preferences/${user.userId}/reset`,
        {},
        { headers: authService.getAuthHeader() }
      );

      await loadPreferences();
      setMessage('✅ Preferences reset to defaults!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error resetting preferences:', err);
      setMessage('❌ Failed to reset preferences');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <Sidebar
          activeView="notifications"
          onViewChange={(view) => {
            if (view !== 'notifications') {
              navigate('/dashboard');
            }
          }}
          categories={categories}
          tags={tags}
          onAddList={() => navigate('/dashboard')}
          onDeleteList={() => {}}
          taskCounts={taskCounts}
        />
        <div className="dashboard-main">
          <div className="notification-settings">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar
        activeView="notifications"
        onViewChange={(view) => {
          if (view !== 'notifications') {
            navigate('/dashboard');
          }
        }}
        categories={categories}
        tags={tags}
        onAddList={() => navigate('/dashboard')}
        onDeleteList={() => {}}
        taskCounts={taskCounts}
      />
      <div className="dashboard-main">
        <div className="dashboard-toolbar">
          <button
            className="back-button"
            onClick={() => navigate('/dashboard')}
          >
            ← Back to Dashboard
          </button>
        </div>
        <div className="notification-settings">
          <div className="settings-header">
            <h1>🔔 Notification Settings</h1>
            <p>Customize when and how you receive task notifications</p>
          </div>

      {message && (
        <div className={`message ${message.includes('❌') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="settings-sections">
        {/* Master Switch */}
        <div className="settings-section">
          <h3>✉️ Email Notifications</h3>
          <div className="setting-item">
            <label className="switch-label">
              <input
                type="checkbox"
                name="emailEnabled"
                checked={preferences.emailEnabled}
                onChange={handleChange}
                className="toggle-switch"
              />
              <span className="toggle-slider"></span>
              <span className="setting-label">Enable Email Notifications</span>
            </label>
            <p className="setting-description">
              Master switch for all email notifications
            </p>
          </div>
        </div>

        {/* Daily Reminders */}
        <div className="settings-section">
          <h3>⏰ Daily Reminders</h3>
          <div className="setting-item">
            <label className="switch-label">
              <input
                type="checkbox"
                name="dailyReminderEnabled"
                checked={preferences.dailyReminderEnabled}
                onChange={handleChange}
                disabled={!preferences.emailEnabled}
                className="toggle-switch"
              />
              <span className="toggle-slider"></span>
              <span className="setting-label">Daily Task Reminders</span>
            </label>
            <p className="setting-description">
              Receive daily reminders for tasks
            </p>
          </div>

          {preferences.dailyReminderEnabled && (
            <div className="setting-item">
              <label className="time-label">
                <span>⏰ Reminder Time:</span>
                <input
                  type="time"
                  name="dailyReminderTime"
                  value={preferences.dailyReminderTime}
                  onChange={handleChange}
                  disabled={!preferences.emailEnabled}
                  className="time-input"
                />
              </label>
              <p className="setting-description">
                Choose what time you want to receive daily reminders
              </p>
            </div>
          )}
        </div>

        {/* Deadline Notifications */}
        <div className="settings-section">
          <h3>📅 Deadline Notifications</h3>

          <div className="setting-item">
            <label className="switch-label">
              <input
                type="checkbox"
                name="deadlineTodayEnabled"
                checked={preferences.deadlineTodayEnabled}
                onChange={handleChange}
                disabled={!preferences.emailEnabled}
                className="toggle-switch"
              />
              <span className="toggle-slider"></span>
              <span className="setting-label">Tasks Due Today</span>
            </label>
            <p className="setting-description">
              Get notified about tasks due today
            </p>
          </div>

          <div className="setting-item">
            <label className="switch-label">
              <input
                type="checkbox"
                name="deadlineTomorrowEnabled"
                checked={preferences.deadlineTomorrowEnabled}
                onChange={handleChange}
                disabled={!preferences.emailEnabled}
                className="toggle-switch"
              />
              <span className="toggle-slider"></span>
              <span className="setting-label">Tasks Due Tomorrow</span>
            </label>
            <p className="setting-description">
              Get notified about tasks due tomorrow
            </p>
          </div>

          <div className="setting-item">
            <label className="switch-label">
              <input
                type="checkbox"
                name="overdueReminderEnabled"
                checked={preferences.overdueReminderEnabled}
                onChange={handleChange}
                disabled={!preferences.emailEnabled}
                className="toggle-switch"
              />
              <span className="toggle-slider"></span>
              <span className="setting-label">Overdue Tasks</span>
            </label>
            <p className="setting-description">
              Get notified about overdue tasks
            </p>
          </div>
        </div>

        {/* Task Events */}
        <div className="settings-section">
          <h3>📋 Task Events</h3>

          <div className="setting-item">
            <label className="switch-label">
              <input
                type="checkbox"
                name="taskAssignedEnabled"
                checked={preferences.taskAssignedEnabled}
                onChange={handleChange}
                disabled={!preferences.emailEnabled}
                className="toggle-switch"
              />
              <span className="toggle-slider"></span>
              <span className="setting-label">Task Assigned to Me</span>
            </label>
            <p className="setting-description">
              Get notified when a task is assigned to you
            </p>
          </div>

          <div className="setting-item">
            <label className="switch-label">
              <input
                type="checkbox"
                name="priorityChangedEnabled"
                checked={preferences.priorityChangedEnabled}
                onChange={handleChange}
                disabled={!preferences.emailEnabled}
                className="toggle-switch"
              />
              <span className="toggle-slider"></span>
              <span className="setting-label">Priority Changes</span>
            </label>
            <p className="setting-description">
              Get notified when task priority changes
            </p>
          </div>

          <div className="setting-item">
            <label className="switch-label">
              <input
                type="checkbox"
                name="taskCompletedEnabled"
                checked={preferences.taskCompletedEnabled}
                onChange={handleChange}
                disabled={!preferences.emailEnabled}
                className="toggle-switch"
              />
              <span className="toggle-slider"></span>
              <span className="setting-label">Task Completed</span>
            </label>
            <p className="setting-description">
              Get notified when your assigned tasks are completed
            </p>
          </div>
        </div>
      </div>

          <div className="settings-actions">
            <button
              className="btn-reset"
              onClick={handleReset}
              disabled={saving}
            >
              🔄 Reset to Defaults
            </button>
            <button
              className="btn-save"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? '💾 Saving...' : '💾 Save Preferences'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;
