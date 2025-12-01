import React from 'react';
import taskService from '../services/taskService';
import './CategoryView.css';
//Category-focused task display organizing tasks into custom lists 
// with active/completed sections and quick actions.
const CategoryView = ({ category, tasks, onTaskClick, onReload }) => {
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

  const handleAddTask = () => {
    // Open task detail sidebar with no task (for creating new task)
    // Pass the category ID so new tasks are assigned to this list
    if (onTaskClick) {
      onTaskClick(null, category?.id);
    }
  };

  // Group tasks by status
  const activeTasks = tasks.filter(task => task.status !== 'COMPLETED');
  const completedTasks = tasks.filter(task => task.status === 'COMPLETED');

  return (
    <div className="category-view-container">
      <div className="category-header">
        <div className="category-title-section">
          {category && (
            <div className="category-color-badge" style={{ backgroundColor: category.color }}></div>
          )}
          <h1 className="view-title">{category ? category.name : 'List'}</h1>
        </div>
        <span className="view-count">{tasks.length}</span>
      </div>

      <button className="add-task-btn-large" onClick={handleAddTask}>+ Add New Task</button>

      <div className="task-list">
        {activeTasks.length > 0 && (
          <div className="task-section">
            {activeTasks.map(task => (
              <div key={task.id} className="task-item" onClick={() => onTaskClick && onTaskClick(task)}>
                <div className="task-checkbox">
                  <input
                    type="checkbox"
                    checked={false}
                    onChange={(e) => toggleTask(e, task.id)}
                  />
                </div>
                <div className="task-details">
                  <span className="task-title">
                    {task.title}
                  </span>
                  {(task.description || task.dueDate || task.priority) && (
                    <div className="task-meta">
                      {task.description && (
                        <span className="task-description">{task.description}</span>
                      )}
                      {task.dueDate && (
                        <span className="task-date">📅 {task.dueDate}</span>
                      )}
                      {task.priority && (
                        <span className={`task-priority priority-${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div className="task-arrow">›</div>
              </div>
            ))}
          </div>
        )}

        {completedTasks.length > 0 && (
          <div className="task-section completed-section">
            <h3 className="section-heading">Completed ({completedTasks.length})</h3>
            {completedTasks.map(task => (
              <div key={task.id} className="task-item completed-task" onClick={() => onTaskClick && onTaskClick(task)}>
                <div className="task-checkbox">
                  <input
                    type="checkbox"
                    checked={true}
                    onChange={(e) => toggleTask(e, task.id)}
                  />
                </div>
                <div className="task-details">
                  <span className="task-title completed">
                    {task.title}
                  </span>
                  {(task.description || task.dueDate) && (
                    <div className="task-meta">
                      {task.dueDate && (
                        <span className="task-date">📅 {task.dueDate}</span>
                      )}
                    </div>
                  )}
                </div>
                <div className="task-arrow">›</div>
              </div>
            ))}
          </div>
        )}

        {tasks.length === 0 && (
          <div className="empty-state">
            <p>No tasks in this list yet.</p>
            <p className="empty-state-hint">Click "+ Add New Task" to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryView;
