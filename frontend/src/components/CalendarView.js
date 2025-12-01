import React, { useState } from 'react';
import './CalendarView.css';
//Interactive calendar displaying tasks in day/week/month views with 
// drag-and-drop and visual deadline indicators.
const CalendarView = ({ tasks, onTaskClick }) => {
  const [viewMode, setViewMode] = useState('month'); // 'day', 'week', 'month'
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showCompleted, setShowCompleted] = useState(false); // Toggle for completed tasks

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const dayNames = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  // Get color based on priority - More vibrant colors
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return '#fca5a5'; // Vibrant red
      case 'MEDIUM':
        return '#fbbf24'; // Vibrant yellow/gold
      case 'LOW':
        return '#6ee7b7'; // Vibrant green
      default:
        return '#d1d5db'; // Grey
    }
  };

  // Get border color for priority
  const getPriorityBorderColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return '#ef4444';
      case 'MEDIUM':
        return '#f59e0b';
      case 'LOW':
        return '#10b981';
      default:
        return '#9e9e9e';
    }
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (viewMode === 'day') {
      newDate.setDate(newDate.getDate() + direction);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + direction);
    }
    setCurrentDate(newDate);
  };

  const getWeekDates = () => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(diff);

    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const getMonthDates = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - (firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1));

    const dates = [];
    const loopDate = new Date(startDate);
    for (let i = 0; i < 35; i++) {
      dates.push(new Date(loopDate));
      loopDate.setDate(loopDate.getDate() + 1);
    }
    return dates;
  };

  // Check if a task spans or includes a specific date
  const isTaskOnDate = (task, date) => {
    const dateStr = date.toISOString().split('T')[0];

    // If task has both start and due date, check if date is within range
    if (task.startDate && task.dueDate) {
      const taskStart = new Date(task.startDate);
      const taskEnd = new Date(task.dueDate);
      const checkDate = new Date(dateStr);

      // Reset times to compare dates only
      taskStart.setHours(0, 0, 0, 0);
      taskEnd.setHours(0, 0, 0, 0);
      checkDate.setHours(0, 0, 0, 0);

      return checkDate >= taskStart && checkDate <= taskEnd;
    }

    // If only due date exists, check if it matches
    if (task.dueDate) {
      return task.dueDate === dateStr;
    }

    return false;
  };

  const getTasksForDate = (date) => {
    return (tasks || [])
      .filter(task => !task.archived) // Hide archived tasks
      .filter(task => showCompleted || task.status !== 'COMPLETED') // Optionally hide completed tasks
      .filter(task => isTaskOnDate(task, date));
  };

  // Detect overlapping tasks for a given date
  const getTaskOverlaps = (date) => {
    const dateTasks = getTasksForDate(date);
    if (dateTasks.length <= 1) return [];

    // Group tasks that overlap
    return dateTasks;
  };

  // Get task span info (how many days it spans)
  const getTaskSpanInfo = (task) => {
    if (!task.startDate || !task.dueDate) return null;

    const start = new Date(task.startDate);
    const end = new Date(task.dueDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    return {
      days: diffDays,
      start: task.startDate,
      end: task.dueDate
    };
  };

  // Check if date is the start of a task span
  const isTaskStart = (task, date) => {
    if (!task.startDate) return false;
    const dateStr = date.toISOString().split('T')[0];
    return task.startDate === dateStr;
  };

  // Check if date is the end of a task span
  const isTaskEnd = (task, date) => {
    if (!task.dueDate) return false;
    const dateStr = date.toISOString().split('T')[0];
    return task.dueDate === dateStr;
  };

  const formatDate = () => {
    if (viewMode === 'day') {
      return `${currentDate.getDate()} ${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    } else if (viewMode === 'week') {
      const weekDates = getWeekDates();
      return `${weekDates[0].getDate()}–${weekDates[6].getDate()} ${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    } else {
      return `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }
  };

  const renderDayView = () => {
    const dayTasks = getTasksForDate(currentDate);
    const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][currentDate.getDay()];

    return (
      <div className="calendar-day-view">
        <div className="calendar-day-header">
          <div className="day-name">{dayName}</div>
          <div className="day-tasks-list">
            {dayTasks.length === 0 ? (
              <div className="no-tasks-message">No tasks scheduled for this day</div>
            ) : (
              dayTasks.map(task => (
                <div
                  key={task.id}
                  className="day-task-card"
                  style={{
                    backgroundColor: getPriorityColor(task.priority),
                    borderLeft: `4px solid ${getPriorityBorderColor(task.priority)}`,
                    cursor: 'pointer'
                  }}
                  onClick={() => onTaskClick && onTaskClick(task)}
                >
                  <div className="task-header-day">
                    <h3 className="task-title-day">{task.title}</h3>
                    <span className={`task-status-badge status-${task.status?.toLowerCase()}`}>
                      {task.status}
                    </span>
                  </div>
                  {task.description && (
                    <p className="task-description-day">{task.description}</p>
                  )}
                  <div className="task-meta-day">
                    <span className="task-priority">
                      {task.priority === 'HIGH' && '🔴 High'}
                      {task.priority === 'MEDIUM' && '🟡 Medium'}
                      {task.priority === 'LOW' && '🟢 Low'}
                    </span>
                    <span className="task-due">Due: {task.dueDate}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const weekDates = getWeekDates();

    return (
      <div className="calendar-week-view">
        <div className="week-header">
          {weekDates.map((date, index) => (
            <div key={index} className="week-day-header">
              <div className="day-name">{dayNames[index]}</div>
              <div className="day-number">{date.getDate()}</div>
            </div>
          ))}
        </div>
        <div className="week-grid">
          {weekDates.map((date, dayIndex) => {
            const dayTasks = getTasksForDate(date);
            const isToday = date.toDateString() === new Date().toDateString();
            return (
              <div key={dayIndex} className={`week-day-column ${isToday ? 'today-column' : ''}`}>
                {dayTasks.length === 0 ? (
                  <div className="no-tasks-week">No tasks</div>
                ) : (
                  dayTasks.map(task => (
                    <div
                      key={task.id}
                      className="week-task-card"
                      style={{
                        backgroundColor: getPriorityColor(task.priority),
                        borderLeft: `4px solid ${getPriorityBorderColor(task.priority)}`,
                        cursor: 'pointer'
                      }}
                      onClick={() => onTaskClick && onTaskClick(task)}
                    >
                      <div className="week-task-title">{task.title}</div>
                      <div className="week-task-priority">
                        {task.priority === 'HIGH' && '🔴'}
                        {task.priority === 'MEDIUM' && '🟡'}
                        {task.priority === 'LOW' && '🟢'}
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMonthView = () => {
    const monthDates = getMonthDates();
    const weeks = [];
    for (let i = 0; i < monthDates.length; i += 7) {
      weeks.push(monthDates.slice(i, i + 7));
    }

    return (
      <div className="calendar-month-view">
        <div className="month-header">
          {dayNames.map(day => (
            <div key={day} className="month-day-name">{day}</div>
          ))}
        </div>
        <div className="month-grid">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="month-week">
              {week.map((date, dayIndex) => {
                const isCurrentMonth = date.getMonth() === currentDate.getMonth();
                const dayTasks = getTasksForDate(date);
                const isToday = date.toDateString() === new Date().toDateString();
                return (
                  <div
                    key={dayIndex}
                    className={`month-day ${!isCurrentMonth ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
                  >
                    <div className="month-day-number">{date.getDate()}</div>
                    <div className="month-day-events">
                      {dayTasks.slice(0, 3).map(task => {
                        const spanInfo = getTaskSpanInfo(task);
                        const isStart = isTaskStart(task, date);
                        const isEnd = isTaskEnd(task, date);
                        const isMid = !isStart && !isEnd && spanInfo;

                        return (
                          <div
                            key={task.id}
                            className={`month-event ${isMid ? 'event-span-middle' : ''} ${isStart ? 'event-span-start' : ''} ${isEnd ? 'event-span-end' : ''}`}
                            style={{
                              backgroundColor: getPriorityColor(task.priority),
                              borderLeft: isStart ? `4px solid ${getPriorityBorderColor(task.priority)}` : 'none',
                              borderRight: isEnd ? `4px solid ${getPriorityBorderColor(task.priority)}` : 'none',
                              cursor: 'pointer',
                              padding: '2px 4px',
                              margin: '2px 0',
                              borderRadius: isStart && isEnd ? '3px' : isStart ? '3px 0 0 3px' : isEnd ? '0 3px 3px 0' : '0',
                              fontSize: '11px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              position: 'relative'
                            }}
                            onClick={() => onTaskClick && onTaskClick(task)}
                            title={spanInfo ? `${task.title} - ${task.priority} priority (${spanInfo.days} days: ${spanInfo.start} to ${spanInfo.end})` : `${task.title} - ${task.priority} priority`}
                          >
                            {isStart && '📅 '}
                            {task.status === 'COMPLETED' ? '✓ ' : ''}
                            {task.title}
                            {spanInfo && spanInfo.days > 1 && isStart && ` (${spanInfo.days}d)`}
                            {isEnd && ' 🎯'}
                          </div>
                        );
                      })}
                      {dayTasks.length > 3 && (
                        <div className="more-events">
                          +{dayTasks.length - 3} more
                          {dayTasks.length > 1 && <span className="overlap-indicator" title="Multiple tasks overlap"> ⚠️</span>}
                        </div>
                      )}
                      {dayTasks.length > 1 && dayTasks.length <= 3 && (
                        <div className="overlap-badge" title={`${dayTasks.length} tasks on this day`}>
                          📊 {dayTasks.length} tasks
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <div className="calendar-title-section">
          <h1 className="view-title">{formatDate()}</h1>
          <button className="add-event-btn" onClick={() => onTaskClick && onTaskClick(null)}>Add Task</button>
        </div>
        <div className="calendar-controls">
          <div className="view-mode-tabs">
            <button
              className={`tab ${viewMode === 'day' ? 'active' : ''}`}
              onClick={() => setViewMode('day')}
            >
              Day
            </button>
            <button
              className={`tab ${viewMode === 'week' ? 'active' : ''}`}
              onClick={() => setViewMode('week')}
            >
              Week
            </button>
            <button
              className={`tab ${viewMode === 'month' ? 'active' : ''}`}
              onClick={() => setViewMode('month')}
            >
              Month
            </button>
          </div>
          <button
            className={`show-completed-btn ${showCompleted ? 'active' : ''}`}
            onClick={() => setShowCompleted(!showCompleted)}
            title={showCompleted ? 'Hide completed tasks' : 'Show completed tasks'}
          >
            {showCompleted ? '✓ Completed' : '✓ Completed'}
          </button>
          <div className="calendar-navigation">
            <button onClick={() => navigateDate(-1)}>‹</button>
            <button onClick={() => navigateDate(1)}>›</button>
          </div>
        </div>
      </div>

      <div className="priority-legend">
        <span className="legend-label">Priority:</span>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#fee2e2', borderLeft: '3px solid #ef4444' }}></span>
          <span>🔴 High</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#fef3c7', borderLeft: '3px solid #f59e0b' }}></span>
          <span>🟡 Medium</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: '#d1fae5', borderLeft: '3px solid #10b981' }}></span>
          <span>🟢 Low</span>
        </div>
      </div>

      <div className="calendar-content">
        {viewMode === 'day' && renderDayView()}
        {viewMode === 'week' && renderWeekView()}
        {viewMode === 'month' && renderMonthView()}
      </div>
    </div>
  );
};

export default CalendarView;
