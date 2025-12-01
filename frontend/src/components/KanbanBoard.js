import React, { useState } from 'react';
import './KanbanBoard.css';
import taskService from '../services/taskService';
//Drag-and-drop task board with three columns (New/In Progress/Completed) 
// featuring visual cards and status actions.
const KanbanBoard = ({ tasks, onTaskClick, onReload }) => {
  const [draggedTask, setDraggedTask] = useState(null);

  // Filter tasks by status
  const newTasks = tasks.filter(task => !task.archived && task.status === 'PENDING');
  const inProgressTasks = tasks.filter(task => !task.archived && task.status === 'IN_PROGRESS');
  const completedTasks = tasks.filter(task => !task.archived && task.status === 'COMPLETED');

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e, newStatus) => {
    e.preventDefault();
    if (draggedTask && draggedTask.status !== newStatus) {
      try {
        await taskService.updateTask(draggedTask.id, { status: newStatus });
        setDraggedTask(null);
        if (onReload) {
          await onReload();
        }
      } catch (err) {
        console.error('Error updating task status:', err);
        alert(`Failed to update status: ${err.response?.data?.message || err.message}`);
      }
    }
    setDraggedTask(null);
  };

  const handleStatusChange = async (taskId, newStatus) => {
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

  const handleArchiveTask = async (taskId) => {
    if (window.confirm('Archive this task?')) {
      try {
        await taskService.archiveTask(taskId);
        if (onReload) {
          await onReload();
        }
      } catch (err) {
        console.error('Error archiving task:', err);
        alert(`Failed to archive task: ${err.response?.data?.message || err.message}`);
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

  const formatDueDate = (dueDate) => {
    if (!dueDate) return null;
    const date = new Date(dueDate);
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

  const renderTaskCard = (task) => {
    const remainingDays = calculateRemainingDays(task.dueDate);
    const effectivePriority = task.effectivePriority || task.priority;

    return (
      <div
        key={task.id}
        className="kanban-card"
        draggable
        onDragStart={(e) => handleDragStart(e, task)}
        onClick={() => onTaskClick && onTaskClick(task)}
        style={{ borderLeft: `4px solid ${getPriorityColor(effectivePriority)}` }}
      >
        <div className="kanban-card-header">
          <h4 className="kanban-card-title">{task.title}</h4>
          <button
            className="kanban-delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleArchiveTask(task.id);
            }}
            title="Archive task"
          >
            ×
          </button>
        </div>

        {task.description && (
          <p className="kanban-card-description">{task.description}</p>
        )}

        <div className="kanban-card-footer">
          <div className="kanban-card-meta">
            {/* Show only priority and ARCHIVED label for archived tasks */}
            {task.archived ? (
              <>
                <span className="archived-badge">📦 ARCHIVED</span>
              </>
            ) : (
              <>
                {task.priority && (
                  <span className={`priority-badge priority-${task.priority.toLowerCase()}`}>
                    {task.priority === 'HIGH' ? '🔴' : task.priority === 'MEDIUM' ? '🟡' : '🟢'} {task.priority}
                  </span>
                )}

                {/* Start Date */}
                {task.startDate && (
                  <div className="start-date-section">
                    <span className="start-date-label">📅 Start:</span>
                    <span className="start-date-value">{formatStartDate(task.startDate)}</span>
                  </div>
                )}

                {/* Due Date */}
                {task.dueDate && (
                  <div className="due-date-section">
                    <span className="due-date-label">🎯 Due:</span>
                    <span className="due-date-text">{formatDueDate(task.dueDate)}</span>
                  </div>
                )}

                {/* Remaining Days with Warning */}
                {task.dueDate && remainingDays !== null && task.status !== 'COMPLETED' && (
                  <div className={`remaining-days-section ${getRemainingDaysClass(remainingDays)}`}>
                    <span className="remaining-days-text">{getRemainingDaysText(remainingDays)}</span>
                    {getDeadlineWarning(remainingDays) && (
                      <span className={`deadline-warning-kanban deadline-${getDeadlineWarning(remainingDays).level}`}>
                        {getDeadlineWarning(remainingDays).icon} {getDeadlineWarning(remainingDays).message}
                      </span>
                    )}
                  </div>
                )}

                {/* Extend Deadline Button */}
                {task.dueDate && task.status !== 'COMPLETED' && (
                  <button
                    className="extend-deadline-btn-kanban"
                    onClick={(e) => handleExtendDeadline(e, task)}
                    title="Extend deadline"
                  >
                    ⏱️ Extend Deadline
                  </button>
                )}

                {/* Date Range Display (if both start and due date exist) */}
                {task.startDate && task.dueDate && (
                  <div className="date-range-section">
                    <span className="date-range-label">📊 DURATION:</span>
                    <span className="date-range-value">
                      {formatStartDate(task.startDate)} → {formatDueDate(task.dueDate)}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Status Change Buttons */}
          <div className="kanban-actions">
            {task.status === 'PENDING' && (
              <button
                className="action-btn btn-start"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusChange(task.id, 'IN_PROGRESS');
                }}
              >
                ▶ Start
              </button>
            )}
            {task.status === 'IN_PROGRESS' && (
              <button
                className="action-btn btn-complete"
                onClick={(e) => {
                  e.stopPropagation();
                  handleStatusChange(task.id, 'COMPLETED');
                }}
              >
                ✓ Complete
              </button>
            )}
            {task.status === 'COMPLETED' && (
              <>
                <button
                  className="action-btn btn-reopen"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStatusChange(task.id, 'PENDING');
                  }}
                >
                  ↺ Reopen
                </button>
                <button
                  className="action-btn btn-archive"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleArchiveTask(task.id);
                  }}
                >
                  📦 Archive
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderColumn = (title, tasksList, status, icon) => {
    return (
      <div
        className="kanban-column"
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, status)}
      >
        <div className="kanban-column-header">
          <h2 className="kanban-column-title">
            <span className="column-icon">{icon}</span>
            {title}
            <span className="task-count">{tasksList.length}</span>
          </h2>
        </div>
        <div className="kanban-column-content">
          {tasksList.length === 0 ? (
            <div className="empty-column">
              <p>No tasks</p>
            </div>
          ) : (
            tasksList.map(task => renderTaskCard(task))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="kanban-board-container">
      <div className="kanban-board-header">
        <div className="header-left">
          <h1 className="view-title">Task Board</h1>
          <p className="view-subtitle">Drag and drop tasks between columns to change their status</p>
        </div>
        <button
          className="add-task-btn-header"
          onClick={() => onTaskClick && onTaskClick(null)}
        >
          + Add Task
        </button>
      </div>
      <div className="kanban-board">
        {renderColumn('New', newTasks, 'PENDING', '✨')}
        {renderColumn('In Progress', inProgressTasks, 'IN_PROGRESS', '⏳')}
        {renderColumn('Completed', completedTasks, 'COMPLETED', '✅')}
      </div>
    </div>
  );
};

export default KanbanBoard;
