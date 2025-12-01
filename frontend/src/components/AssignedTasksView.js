import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import taskService from '../services/taskService';
import './AssignedTasksView.css';
//Task list view showing assigned tasks with priority colors, due dates, 
// and completion toggles with archive functionality.
const AssignedTasksView = ({ onTaskClick, onReload }) => {
  const { user } = useAuth();
  const [assignedTasks, setAssignedTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAssignedTasks();
  }, [user]);

  const loadAssignedTasks = async () => {
    if (!user || !user.userId) return;

    try {
      setLoading(true);
      const tasks = await taskService.getAssignedTasks(user.userId);
      setAssignedTasks(tasks);
    } catch (error) {
      console.error('Error loading assigned tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (e, taskId) => {
    e.stopPropagation();
    try {
      await taskService.toggleComplete(taskId);
      await loadAssignedTasks();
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
        await loadAssignedTasks();
        if (onReload) {
          await onReload();
        }
      } catch (error) {
        console.error('Error archiving task:', error);
        alert(`Failed to archive task: ${error.message}`);
      }
    }
  };

  const calculateRemainingDays = (dueDate) => {
    if (!dueDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getRemainingDaysText = (days) => {
    if (days === null) return null;
    if (days < 0) return `${Math.abs(days)} days overdue`;
    if (days === 0) return 'Due today';
    if (days === 1) return '1 day left';
    return `${days} days left`;
  };

  const getRemainingDaysClass = (days) => {
    if (days === null) return '';
    if (days < 0) return 'overdue';
    if (days === 0) return 'due-today';
    if (days <= 3) return 'due-soon';
    return '';
  };

  if (loading) {
    return <div className="assigned-view-container">Loading...</div>;
  }

  return (
    <div className="assigned-view-container">
      <div className="assigned-header">
        <h1 className="view-title">Assigned to Me</h1>
        <span className="view-count">{assignedTasks.length}</span>
      </div>

      <div className="task-list">
        {assignedTasks.length === 0 ? (
          <div className="no-tasks-message">
            <p>🎉 You have no assigned tasks!</p>
          </div>
        ) : (
          assignedTasks.map(task => {
            const remainingDays = calculateRemainingDays(task.dueDate);
            const effectivePriority = task.effectivePriority || task.priority || 'MEDIUM';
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
                  <span className={`task-title ${task.status === 'COMPLETED' ? 'completed' : ''}`}>
                    {task.title}
                  </span>
                  {(task.dueDate || task.priority) && (
                    <div className="task-meta">
                      {task.dueDate && (
                        <>
                          <span className="task-date">📅 {task.dueDate}</span>
                          {remainingDays !== null && (
                            <span className={`days-left ${getRemainingDaysClass(remainingDays)}`}>
                              {getRemainingDaysText(remainingDays)}
                            </span>
                          )}
                        </>
                      )}
                      {task.priority && (
                        <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                          {task.priority === 'HIGH' ? '🔴' : task.priority === 'MEDIUM' ? '🟡' : '🟢'} {task.priority}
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
          })
        )}
      </div>
    </div>
  );
};

export default AssignedTasksView;
