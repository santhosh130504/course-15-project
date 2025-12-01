import React from "react";
//Reusable task display component with priority badges and status tracking.
//  Shows due dates and completion states.
function TaskList({ tasks, onDelete, onToggleComplete }) {
  // Calculate remaining days until due date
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

  // Get color for remaining days
  const getRemainingDaysColor = (days) => {
    if (days < 0) return 'danger'; // Overdue
    if (days === 0) return 'warning'; // Due today
    if (days <= 3) return 'warning'; // Due soon
    return 'info'; // Plenty of time
  };

  // Get remaining days text
  const getRemainingDaysText = (days) => {
    if (days < 0) return `${Math.abs(days)} days overdue`;
    if (days === 0) return 'Due today';
    if (days === 1) return '1 day remaining';
    return `${days} days remaining`;
  };

  // Get priority badge color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return { bg: '#ef5350', text: 'white' };
      case 'MEDIUM':
        return { bg: '#ffa726', text: 'white' };
      case 'LOW':
        return { bg: '#66bb6a', text: 'white' };
      default:
        return { bg: '#9e9e9e', text: 'white' };
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center mt-5">
        <p>No tasks yet! Add your first task above.</p>
      </div>
    );
  }

  return (
    <div className="task-list mt-4">
      {tasks.map((task) => {
        const remainingDays = calculateRemainingDays(task.dueDate);
        const priorityColor = getPriorityColor(task.priority);

        return (
          <div key={task.id} className="task-card mb-3 p-3 border rounded shadow-sm">
            <div className="d-flex justify-content-between align-items-start">
              <div className="flex-grow-1">
                <h5 style={{
                  textDecoration: task.status === 'COMPLETED' ? 'line-through' : 'none',
                  marginBottom: '0.5rem'
                }}>
                  {task.title}
                </h5>
                <p className="text-muted mb-2">{task.description}</p>

                {/* Priority and Status Badges */}
                <div className="mb-2">
                  <span
                    className="badge me-2"
                    style={{
                      backgroundColor: priorityColor.bg,
                      color: priorityColor.text,
                      fontSize: '0.85rem'
                    }}
                  >
                    {task.priority === 'HIGH' && '🔴'}
                    {task.priority === 'MEDIUM' && '🟡'}
                    {task.priority === 'LOW' && '🟢'}
                    {task.priority || 'MEDIUM'}
                  </span>
                  <span className="badge bg-secondary me-2" style={{ fontSize: '0.85rem' }}>
                    {task.status || 'PENDING'}
                  </span>
                </div>

                {/* Date Information */}
                <div className="small">
                  {task.startDate && (
                    <div className="text-muted mb-1">
                      📅 Start: <strong>{new Date(task.startDate).toLocaleDateString()}</strong>
                    </div>
                  )}
                  {task.dueDate && (
                    <div className="mb-1">
                      <span className="text-muted">🎯 Due: </span>
                      <strong>{new Date(task.dueDate).toLocaleDateString()}</strong>
                      {remainingDays !== null && task.status !== 'COMPLETED' && (
                        <span className={`badge bg-${getRemainingDaysColor(remainingDays)} ms-2`}>
                          {getRemainingDaysText(remainingDays)}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-success"
                  onClick={() => onToggleComplete(task.id)}
                  title={task.status === 'COMPLETED' ? 'Mark as pending' : 'Mark as complete'}
                >
                  {task.status === 'COMPLETED' ? '↶' : '✓'}
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(task.id)}
                  title="Delete task"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TaskList;
