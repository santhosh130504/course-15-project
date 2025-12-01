import React from "react";
import "../styles/layout.css";
// Navigation header with app logo, title, and search input field for global task searching.
function Header() {
  return (
    <nav className="navbar bg-dark text-white px-4">
      <h3 className="fw-bold">📝 To-Do Tracker</h3>
      <input
        type="text"
        className="form-control search-input"
        placeholder="Search tasks..."
      />
    </nav>
  );
}

export default Header;
