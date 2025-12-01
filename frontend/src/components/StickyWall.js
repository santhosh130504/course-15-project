import React from 'react';
import './StickyWall.css';
import taskService from '../services/taskService';
//Visual task management view displaying tasks as color-coded sticky notes. Features priority indicators, 
// due dates, and task actions.
const StickyWall = ({ tasks, onTaskClick, onReload }) => {
  const colors = ['#FFFACD', '#B0E0E6', '#FFB6C1', '#FFDAB9', '#DDA0DD', '#98FB98', '#F0E68C', '#FFA07A'];

  const getColorForTask = (taskId) => {
    return colors[taskId % colors.length];
  };

  // Get priority border color that's more visible
  const getPriorityBorderColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return '#dc2626'; // Darker Red
      case 'MEDIUM':
        return '#ea580c'; // Darker Orange
      case 'LOW':
        return '#059669'; // Darker Green
      default:
        return 'transparent';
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

  const formatDueDate = (dueDate) => {
    if (!dueDate) return null;
    const date = new Date(dueDate);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatCreatedDate = (createdAt) => {
    if (!createdAt) return null;
    const date = new Date(createdAt);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatStartDate = (startDate) => {
    if (!startDate) return null;
    const date = new Date(startDate);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getDeadlineWarning = (days) => {
    if (days === null) return null;
    if (days < 0) return { level: 'critical', icon: '⚠️', message: 'OVERDUE' };
    if (days === 0) return { level: 'urgent', icon: '🔥', message: 'DUE TODAY' };
    if (days <= 3) return { level: 'warning', icon: '⏰', message: 'APPROACHING' };
    return null;
  };

  const handleExtendDeadline = async (e, task) => {
    e.stopPropagation();
    const options = [
      { label: '+1 day', days: 1 },
      { label: '+3 days', days: 3 },
      { label: '+7 days', days: 7 },
      { label: '+14 days', days: 14 },
      { label: '+30 days', days: 30 }
    ];

    const choice = window.prompt(
      `Extend deadline for "${task.title}"?\n\n` +
      options.map((opt, idx) => `${idx + 1}. ${opt.label}`).join('\n') +
      '\n\nEnter 1-5:'
    );

    const selectedOption = options[parseInt(choice) - 1];
    if (!selectedOption) {
      return;
    }

    try {
      const currentDueDate = new Date(task.dueDate);
      const newDueDate = new Date(currentDueDate);
      newDueDate.setDate(newDueDate.getDate() + selectedOption.days);

      await taskService.updateTask(task.id, {
        dueDate: newDueDate.toISOString().split('T')[0]
      });

      if (onReload) {
        await onReload();
      }
      alert(`Deadline extended by ${selectedOption.days} day(s)!`);
    } catch (err) {
      console.error('Error extending deadline:', err);
      alert(`Failed to extend deadline: ${err.response?.data?.message || err.message}`);
    }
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

  const handleAddNote = () => {
    // Open task detail sidebar with no task (for creating new task)
    if (onTaskClick) {
      onTaskClick(null);
    }
  };

  const handleArchiveTask = async (e, taskId) => {
    e.stopPropagation();
    if (window.confirm('Archive this task?')) {
      try {
        console.log('Archiving task with ID:', taskId);
        const response = await taskService.archiveTask(taskId);
        console.log('Archive response:', response);
        if (onReload) {
          await onReload();
        }
      } catch (err) {
        console.error('Error archiving task:', err);
        console.error('Error details:', err.response?.data || err.message);
        alert(`Failed to archive task: ${err.response?.data?.message || err.message}`);
      }
    }
  };

  const handleStatusChange = async (e, taskId, newStatus) => {
    e.stopPropagation();
    try {
      await taskService.updateTask(taskId, { status: newStatus });
      if (onReload) {
        await onReload();
      }
    } catch (err) {
      console.error('Error updating task status:', err);
      alert(`Failed to update status: ${err.response?.data?.message || err.message}`);
    }
  };

  const getStatusBadgeConfig = (status, archived) => {
    if (archived) {
      return { label: 'ARCHIVED', className: 'archived', icon: '📦' };
    }
    switch (status) {
      case 'PENDING':
        return { label: 'NEW', className: 'new', icon: '✨' };
      case 'IN_PROGRESS':
        return { label: 'IN PROGRESS', className: 'in-progress', icon: '⏳' };
      case 'COMPLETED':
        return { label: 'COMPLETED', className: 'completed', icon: '✅' };
      default:
        return { label: 'NEW', className: 'new', icon: '✨' };
    }
  };

  // Separate active and archived tasks
  const activeTasks = tasks ? tasks.filter(task => !task.archived) : [];
  const archivedTasks = tasks ? tasks.filter(task => task.archived) : [];

  const renderTask = (task) => {
    const remainingDays = calculateRemainingDays(task.dueDate);
    const effectivePriority = task.effectivePriority || task.priority;
    const statusConfig = getStatusBadgeConfig(task.status, task.archived);

    return (
      <div
        key={task.id}
        className="sticky-note"
        style={{
          backgroundColor: getColorForTask(task.id),
          borderTop: `5px solid ${getPriorityBorderColor(effectivePriority)}`
        }}
        onClick={() => onTaskClick && onTaskClick(task)}
      >
        <div className="sticky-note-header">
          <div className="header-top">
            <span className={`status-badge status-${statusConfig.className}`}>
              {statusConfig.icon} {statusConfig.label}
            </span>
            <button
              className="sticky-delete-btn"
              onClick={(e) => handleArchiveTask(e, task.id)}
              title="Archive task"
            >
              ×
            </button>
          </div>
          <h3 className="sticky-note-title">{task.title}</h3>
        </div>
        <pre className="sticky-note-content">{task.description || ''}</pre>

        {/* Action Buttons */}
        {!task.archived && (
          <div className="task-actions">
            {task.status === 'PENDING' && (
              <button
                className="action-btn btn-start"
                onClick={(e) => handleStatusChange(e, task.id, 'IN_PROGRESS')}
              >
                ▶ Start
              </button>
            )}
            {task.status === 'IN_PROGRESS' && (
              <button
                className="action-btn btn-complete"
                onClick={(e) => handleStatusChange(e, task.id, 'COMPLETED')}
              >
                ✓ Complete
              </button>
            )}
            {task.status === 'COMPLETED' && (
              <>
                <button
                  className="action-btn btn-archive"
                  onClick={(e) => handleArchiveTask(e, task.id)}
                >
                  📦 Archive
                </button>
                <button
                  className="action-btn btn-reopen"
                  onClick={(e) => handleStatusChange(e, task.id, 'PENDING')}
                >
                  ↺ Reopen
                </button>
              </>
            )}
          </div>
        )}

        <div className="sticky-note-footer">
          {/* Show only ARCHIVED badge for archived tasks */}
          {task.archived ? (
            <span className="archived-badge-sticky">📦 ARCHIVED</span>
          ) : (
            <>
              {task.priority && (
                <div className="priority-info">
                  <span className={`priority-badge-sticky priority-${task.priority.toLowerCase()}`}>
                    {task.priority === 'HIGH' ? '🔴' : task.priority === 'MEDIUM' ? '🟡' : '🟢'} {task.priority}
                  </span>
                </div>
              )}

              {/* Start Date */}
              {task.startDate && (
                <div className="start-date-info">
                  <span className="start-date-label">📅 Start:</span>
                  <span className="start-date-value">{formatStartDate(task.startDate)}</span>
                </div>
              )}

              {/* Due Date */}
              {task.dueDate && (
                <>
                  <div className="due-date-info">
                    <span className="due-date-label">🎯 Due:</span>
                    <span className="due-date-value">{formatDueDate(task.dueDate)}</span>
                  </div>

                  {/* Remaining Days with Warning */}
                  {remainingDays !== null && (
                    <div className={`remaining-days ${getRemainingDaysClass(remainingDays)}`}>
                      <span className="remaining-days-text">{getRemainingDaysText(remainingDays)}</span>
                      {getDeadlineWarning(remainingDays) && (
                        <span className={`deadline-warning deadline-${getDeadlineWarning(remainingDays).level}`}>
                          {getDeadlineWarning(remainingDays).icon} {getDeadlineWarning(remainingDays).message}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Extend Deadline Button */}
                  {task.status !== 'COMPLETED' && (
                    <button
                      className="extend-deadline-btn"
                      onClick={(e) => handleExtendDeadline(e, task)}
                      title="Extend deadline"
                    >
                      ⏱️ Extend Deadline
                    </button>
                  )}
                </>
              )}

              {/* Date Range Display (if both start and due date exist) */}
              {task.startDate && task.dueDate && (
                <div className="date-range-info">
                  <span className="date-range-label">📊 Duration:</span>
                  <span className="date-range-value">
                    {formatStartDate(task.startDate)} → {formatDueDate(task.dueDate)}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="sticky-wall-container">
      <div className="sticky-wall-header">
        <h1 className="view-title">Sticky Wall</h1>
      </div>

      <div className="sticky-wall-grid">
        {/* Active Tasks */}
        {activeTasks.map(task => renderTask(task))}

        <div className="sticky-note add-note" onClick={handleAddNote}>
          <div className="add-note-icon">+</div>
        </div>
      </div>

      {/* Archived Tasks Section */}
      {archivedTasks.length > 0 && (
        <>
          <div className="archived-separator">
            <span className="separator-line"></span>
            <span className="separator-text">ARCHIVED</span>
            <span className="separator-line"></span>
          </div>
          <div className="sticky-wall-grid archived-grid">
            {archivedTasks.map(task => renderTask(task))}
          </div>
        </>
      )}
    </div>
  );
};

export default StickyWall;
