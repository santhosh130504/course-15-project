import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import userService from '../services/userService';
import taskService from '../services/taskService';
import './TodayView.css';
//Focused dashboard showing only today's due tasks. Includes 
// completion toggles and visual priority indicators.
const TodayView = ({ tasks, onTaskClick, onReload }) => {
  const { user } = useAuth();
  const [userCache, setUserCache] = useState({});

  // Use local date to avoid timezone issues
  const getLocalDateString = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = getLocalDateString();

  // Filter tasks for today
  const todayTasks = tasks ? tasks.filter(task => task.dueDate === today) : [];

  useEffect(() => {
    const loadUserInfo = async () => {
      const newUserCache = { ...userCache };
      for (const task of todayTasks) {
        if (task.userId && !newUserCache[task.userId]) {
          try {
            const userInfo = await userService.getUserById(task.userId);
            newUserCache[task.userId] = userInfo.username;
          } catch (error) {
            console.error('Error loading user:', error);
            newUserCache[task.userId] = 'Unknown';
          }
        }
      }
      setUserCache(newUserCache);
    };

    if (todayTasks.length > 0) {
      loadUserInfo();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayTasks]);

  const toggleTask = async (e, taskId) => {
    e.stopPropagation();
    try {
      await taskService.toggleComplete(taskId);
      if (onReload) {
        await onReload();
      }
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const handleDeleteTask = async (e, taskId) => {
    e.stopPropagation();
    if (window.confirm('Archive this task?')) {
      try {
        await taskService.archiveTask(taskId);
        if (onReload) {
          await onReload();
        }
      } catch (error) {
        console.error('Error archiving task:', error);
        alert(`Failed to archive task: ${error.message}`);
      }
    }
  };

  const handleAddTask = () => {
    // Open task detail sidebar with no task (for creating new task)
    if (onTaskClick) {
      onTaskClick(null);
    }
  };

  return (
    <div className="today-view-container">
      <div className="today-header">
        <h1 className="view-title">Today</h1>
        <span className="view-count">{todayTasks.length}</span>
      </div>

      {todayTasks.length === 0 ? (
        <div className="no-tasks-message">
          <p>No tasks due today</p>
        </div>
      ) : (
        <div className="task-list">
          {todayTasks.map(task => {
            const effectivePriority = task.effectivePriority || task.priority || 'MEDIUM';
            const isOwnedByOthers = task.userId !== user?.userId;

            return (
              <div
                key={task.id}
                className="task-item"
                data-priority={effectivePriority}
                onClick={() => onTaskClick && onTaskClick(task)}
              >
                <div className="task-checkbox">
                  <input
                    type="checkbox"
                    checked={task.status === 'COMPLETED'}
                    onChange={(e) => toggleTask(e, task.id)}
                  />
                </div>
                <div className="task-details">
                  <div className="task-title-row">
                    <span className={`task-title ${task.status === 'COMPLETED' ? 'completed' : ''}`}>
                      {task.title}
                    </span>
                    {isOwnedByOthers && userCache[task.userId] && (
                      <span className="task-owner-badge" title={`Created by ${userCache[task.userId]}`}>
                        👤 {userCache[task.userId]}
                      </span>
                    )}
                  </div>
                  {task.priority && (
                    <div className="task-meta">
                      <span className="task-date">📅 Due today</span>
                      <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                        {task.priority === 'HIGH' ? '🔴' : task.priority === 'MEDIUM' ? '🟡' : '🟢'} {task.priority}
                      </span>
                      {task.priorityEscalated && (
                        <span className="priority-escalated-badge" title="Priority escalated due to approaching due date">
                          ⚠️ Escalated
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <button
                  className="task-delete-btn"
                  onClick={(e) => handleDeleteTask(e, task.id)}
                  title="Archive task"
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TodayView;
