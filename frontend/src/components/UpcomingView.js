import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import taskService from '../services/taskService';
import userService from '../services/userService';
import './UpcomingView.css';
//Organized task view categorizing by time periods (Today/Tomorrow/This Week).
//  Features due date tracking and priority escalation.
const UpcomingView = ({ tasks, onTaskClick, onReload }) => {
  const { user } = useAuth();
  const [userCache, setUserCache] = useState({});

  // Date filtering logic - use local date to avoid timezone issues
  const getLocalDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const endOfWeek = new Date(today);
  endOfWeek.setDate(endOfWeek.getDate() + 7);

  // Fetch user details and cache them
  useEffect(() => {
    const fetchUserDetails = async () => {
      if (!tasks) return;

      const userIds = new Set();
      tasks.forEach(task => {
        if (task.userId && task.userId !== user?.userId) {
          userIds.add(task.userId);
        }
      });

      const newCache = { ...userCache };
      for (const userId of userIds) {
        if (!newCache[userId]) {
          try {
            const userDetails = await userService.getUserProfile(userId);
            newCache[userId] = userDetails;
          } catch (err) {
            console.error(`Error fetching user ${userId}:`, err);
          }
        }
      }
      setUserCache(newCache);
    };

    fetchUserDetails();
  }, [tasks, user]);

  const filterTasksByDate = (taskList) => {
    if (!taskList) return { today: [], tomorrow: [], thisWeek: [] };

    const todayStr = getLocalDateString(today);
    const tomorrowStr = getLocalDateString(tomorrow);
    const endOfWeekStr = getLocalDateString(endOfWeek);

    const todayTasks = taskList.filter(task => task.dueDate === todayStr);
    const tomorrowTasks = taskList.filter(task => task.dueDate === tomorrowStr);
    const thisWeekTasks = taskList.filter(task => {
      if (!task.dueDate) return false;
      // Use string comparison to avoid timezone issues
      return task.dueDate > tomorrowStr && task.dueDate <= endOfWeekStr;
    });

    return { today: todayTasks, tomorrow: tomorrowTasks, thisWeek: thisWeekTasks };
  };

  const { today: todayTasks, tomorrow: tomorrowTasks, thisWeek: thisWeekTasks } = filterTasksByDate(tasks);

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

  const renderTaskList = (taskList) => (
    <div className="task-list">
      {taskList.map(task => {
        const remainingDays = calculateRemainingDays(task.dueDate);
        const effectivePriority = task.effectivePriority || task.priority || 'MEDIUM';
        return (
          <div
            key={task.id}
            className="task-item"
            data-priority={effectivePriority}
            onClick={() => onTaskClick && onTaskClick(task)}
          >
            <div className="task-details">
              <div className="task-title-row">
                <span className={`task-title ${task.status === 'COMPLETED' ? 'completed' : ''}`}>
                  {task.title}
                </span>
                {task.priorityEscalated && (
                  <span className="priority-escalated" title="Priority auto-upgraded based on due date">
                    ⚡ {task.effectivePriority}
                  </span>
                )}
              </div>
              {(task.dueDate || task.subtasks || task.categoryId || (task.userId && task.userId !== user?.userId)) && (
                <div className="task-meta">
                  <span className="task-date">📅 {task.dueDate}</span>
                  {remainingDays !== null && (
                    <span className={`days-left ${getRemainingDaysClass(remainingDays)}`}>
                      {getRemainingDaysText(remainingDays)}
                    </span>
                  )}
                  {task.userId && task.userId !== user?.userId && (
                    <span className="owner-badge" title={`Created by ${userCache[task.userId]?.username || 'Loading...'}`}>
                      👤 {userCache[task.userId]?.username || 'Loading...'}
                    </span>
                  )}
                  {task.subtasks && task.subtasks.length > 0 && (
                    <span className="task-subtasks">{task.subtasks.length} Subtasks</span>
                  )}
                  {task.categoryId && (
                    <span className="task-category">
                      Category {task.categoryId}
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
  );

  const totalCount = todayTasks.length + tomorrowTasks.length + thisWeekTasks.length;

  return (
    <div className="upcoming-view-container">
      <div className="upcoming-header">
        <h1 className="view-title">Upcoming</h1>
        <span className="view-count">{totalCount}</span>
      </div>

      <div className="upcoming-sections">
        <div className="upcoming-section">
          <h2 className="section-title">Today</h2>
          {todayTasks.length === 0 ? (
            <div className="no-tasks-message">No tasks due today</div>
          ) : (
            renderTaskList(todayTasks)
          )}
        </div>

        <div className="upcoming-section">
          <h2 className="section-title">Tomorrow</h2>
          {tomorrowTasks.length === 0 ? (
            <div className="no-tasks-message">No tasks due tomorrow</div>
          ) : (
            renderTaskList(tomorrowTasks)
          )}
        </div>

        <div className="upcoming-section">
          <h2 className="section-title">This Week</h2>
          {thisWeekTasks.length === 0 ? (
            <div className="no-tasks-message">No tasks this week</div>
          ) : (
            renderTaskList(thisWeekTasks)
          )}
        </div>
      </div>
    </div>
  );
};

export default UpcomingView;
