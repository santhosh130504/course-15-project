import React from 'react';
import './ArchiveView.css';
import taskService from '../services/taskService';
// Displays archived tasks with restore/delete functionality and status badges
const ArchiveView = ({ tasks, onTaskClick, onReload }) => {
  const archivedTasks = tasks.filter(task => task.archived);

  const handleUnarchive = async (e, taskId) => {
    e.stopPropagation();
    if (window.confirm('Restore this task from archive?')) {
      try {
        await taskService.unarchiveTask(taskId);
        if (onReload) {
          await onReload();
        }
      } catch (err) {
        console.error('Error unarchiving task:', err);
        alert(`Failed to unarchive task: ${err.response?.data?.message || err.message}`);
      }
    }
  };

  const handlePermanentDelete = async (e, taskId) => {
    e.stopPropagation();
    if (window.confirm('Permanently delete this task? This action cannot be undone.')) {
      try {
        await taskService.deleteTask(taskId);
        if (onReload) {
          await onReload();
        }
      } catch (err) {
        console.error('Error deleting task:', err);
        alert(`Failed to delete task: ${err.response?.data?.message || err.message}`);
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return '#ef5350';
      case 'MEDIUM':
        return '#ffa726';
      case 'LOW':
        return '#66bb6a';
      default:
        return '#999';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING':
        return { label: 'New', className: 'new', icon: '✨' };
      case 'IN_PROGRESS':
        return { label: 'In Progress', className: 'in-progress', icon: '⏳' };
      case 'COMPLETED':
        return { label: 'Completed', className: 'completed', icon: '✅' };
      default:
        return { label: 'Unknown', className: 'new', icon: '?' };
    }
  };

  return (
    <div className="archive-view-container">
      <div className="archive-header">
        <h1 className="view-title">
          <span className="archive-icon">📦</span>
          Archived Tasks
        </h1>
        <p className="archive-subtitle">
          {archivedTasks.length} {archivedTasks.length === 1 ? 'task' : 'tasks'} in archive
        </p>
      </div>

      {archivedTasks.length === 0 ? (
        <div className="empty-archive">
          <div className="empty-icon">📦</div>
          <h3>No archived tasks</h3>
          <p>Archived tasks will appear here</p>
        </div>
      ) : (
        <div className="archive-grid">
          {archivedTasks.map(task => {
            const statusBadge = getStatusBadge(task.status);
            return (
              <div
                key={task.id}
                className="archive-card"
                onClick={() => onTaskClick && onTaskClick(task)}
                style={{ borderLeft: `4px solid ${getPriorityColor(task.priority)}` }}
              >
                <div className="archive-card-header">
                  <div className="archive-card-badges">
                    <span className={`status-badge status-${statusBadge.className}`}>
                      {statusBadge.icon} {statusBadge.label}
                    </span>
                    {task.priority && (
                      <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                        {task.priority === 'HIGH' ? '🔴' : task.priority === 'MEDIUM' ? '🟡' : '🟢'} {task.priority}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="archive-card-title">{task.title}</h3>

                {task.description && (
                  <p className="archive-card-description">{task.description}</p>
                )}

                <div className="archive-card-footer">
                  <div className="archive-date-info">
                    {task.createdAt && (
                      <span className="date-item">
                        <span className="date-label">Created:</span>
                        <span className="date-value">{formatDate(task.createdAt)}</span>
                      </span>
                    )}
                    {task.dueDate && (
                      <span className="date-item">
                        <span className="date-label">Due:</span>
                        <span className="date-value">{formatDate(task.dueDate)}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ArchiveView;
