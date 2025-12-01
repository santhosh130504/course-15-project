import React, { useState } from "react";
//Form component for task creation with validation. Includes priority 
//selection with color coding and date constraints.
function TaskForm({ addTask }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
    status: "PENDING",
    startDate: "",
    dueDate: "",
  });

  // Get today's date in YYYY-MM-DD format for min attribute
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || formData.title.trim() === '') {
      alert("Please enter a task title!");
      return;
    }

    // Check if title is only numbers
    if (/^\d+$/.test(formData.title.trim())) {
      alert('Task title cannot be only numbers. Please include at least one letter.');
      return;
    }

    // Validate dates
    if (formData.startDate && formData.dueDate) {
      if (new Date(formData.startDate) > new Date(formData.dueDate)) {
        alert("Start date cannot be after due date!");
        return;
      }
    }

    addTask(formData);
    setFormData({
      title: "",
      description: "",
      priority: "MEDIUM",
      status: "PENDING",
      startDate: "",
      dueDate: ""
    });
  };

  return (
    <div className="task-form mb-4 p-3 border rounded">
      <h5 className="mb-3">➕ Add New Task</h5>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-12 mb-2">
            <input
              type="text"
              name="title"
              placeholder="Task Title *"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="row">
          <div className="col-md-4 mb-2">
            <label className="form-label small text-muted mb-1">Priority</label>
            <select
              name="priority"
              className="form-select"
              value={formData.priority}
              onChange={handleChange}
              style={{
                backgroundColor:
                  formData.priority === 'HIGH' ? '#ffebee' :
                  formData.priority === 'MEDIUM' ? '#fff3e0' :
                  '#e8f5e9',
                borderColor:
                  formData.priority === 'HIGH' ? '#ef5350' :
                  formData.priority === 'MEDIUM' ? '#ffa726' :
                  '#66bb6a',
                fontWeight: '500'
              }}
            >
              <option value="LOW">🟢 Low Priority</option>
              <option value="MEDIUM">🟡 Medium Priority</option>
              <option value="HIGH">🔴 High Priority</option>
            </select>
          </div>
          <div className="col-md-4 mb-2">
            <label className="form-label small text-muted mb-1">Start Date</label>
            <input
              type="date"
              name="startDate"
              className="form-control"
              value={formData.startDate}
              onChange={handleChange}
              min={getTodayDate()}
            />
          </div>
          <div className="col-md-4 mb-2">
            <label className="form-label small text-muted mb-1">Due Date</label>
            <input
              type="date"
              name="dueDate"
              className="form-control"
              value={formData.dueDate}
              onChange={handleChange}
              min={formData.startDate || getTodayDate()}
            />
          </div>
        </div>
        <div className="mb-2">
          <textarea
            name="description"
            placeholder="Description (optional)"
            className="form-control"
            rows="2"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
