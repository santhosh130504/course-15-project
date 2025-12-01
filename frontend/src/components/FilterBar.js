import React from "react";
//Simple task filtering component with status buttons 
// (All/Pending/Completed) and task count display.
function FilterBar({ filter, setFilter, taskCount }) {
  return (
    <div className="filter-bar mb-3 p-3 bg-light rounded">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h6>Filter Tasks ({taskCount} total)</h6>
        </div>
        <div className="btn-group">
          <button
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`btn btn-sm ${filter === 'pending' ? 'btn-warning' : 'btn-outline-warning'}`}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>
          <button
            className={`btn btn-sm ${filter === 'completed' ? 'btn-success' : 'btn-outline-success'}`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
