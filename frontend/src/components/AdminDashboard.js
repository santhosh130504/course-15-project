import React, { useState, useEffect } from 'react';
import userService from '../services/userService';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';
//Admin interface for user management, role changes, and user statistics
const AdminDashboard = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserData, setNewUserData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'CONTRIBUTOR'
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const allUsers = await userService.getAllUsers();
      setUsers(allUsers);
      setError('');
    } catch (err) {
      console.error('Error loading users:', err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await userService.updateUserRole(userId, newRole);
      await loadUsers();
      setError('');
    } catch (err) {
      console.error('Error updating role:', err);
      setError('Failed to update user role');
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await userService.createUser(newUserData);
      await loadUsers();
      setShowAddUserModal(false);
      setNewUserData({
        username: '',
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        role: 'CONTRIBUTOR'
      });
      setError('');
    } catch (err) {
      console.error('Error adding user:', err);
      setError(err.response?.data?.message || 'Failed to add user');
    }
  };

  const handleNewUserChange = (e) => {
    setNewUserData({
      ...newUserData,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return <div className="admin-dashboard">Loading...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="admin-header-content">
          <div>
            <h1>👨‍💼 Admin Dashboard</h1>
            <p>Manage users and their roles</p>
          </div>
          <button className="btn-add-user" onClick={() => setShowAddUserModal(true)}>
            ➕ Add User
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Name</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>
                  <strong>{u.username}</strong>
                  {u.id === user.userId && <span className="badge-current"> (You)</span>}
                </td>
                <td>{u.email}</td>
                <td>{u.firstName} {u.lastName}</td>
                <td>
                  <select
                    value={u.role || 'CONTRIBUTOR'}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    className={`role-select role-${u.role?.toLowerCase()}`}
                    disabled={u.id === user.userId}
                  >
                    <option value="CONTRIBUTOR">👤 Contributor</option>
                    <option value="ADMIN">👨‍💼 Admin</option>
                  </select>
                </td>
                <td>
                  <span className={`status-badge ${u.active ? 'active' : 'inactive'}`}>
                    {u.active ? '✅ Active' : '❌ Inactive'}
                  </span>
                </td>
                <td>
                  {u.id !== user.userId && (
                    <button
                      className="btn-manage"
                      onClick={() => handleRoleChange(u.id, u.role === 'ADMIN' ? 'CONTRIBUTOR' : 'ADMIN')}
                    >
                      {u.role === 'ADMIN' ? '⬇️ Demote' : '⬆️ Promote'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>{users.length}</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.role === 'ADMIN').length}</h3>
          <p>Admins</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.role === 'CONTRIBUTOR').length}</h3>
          <p>Contributors</p>
        </div>
        <div className="stat-card">
          <h3>{users.filter(u => u.active).length}</h3>
          <p>Active Users</p>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddUserModal && (
        <>
          <div className="modal-overlay" onClick={() => setShowAddUserModal(false)}></div>
          <div className="add-user-modal">
            <div className="modal-header">
              <h2>➕ Add New User</h2>
              <button className="close-btn" onClick={() => setShowAddUserModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddUser} className="add-user-form">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={newUserData.firstName}
                    onChange={handleNewUserChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={newUserData.lastName}
                    onChange={handleNewUserChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  name="username"
                  value={newUserData.username}
                  onChange={handleNewUserChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={newUserData.email}
                  onChange={handleNewUserChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={newUserData.password}
                  onChange={handleNewUserChange}
                  required
                  minLength="6"
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select
                  name="role"
                  value={newUserData.role}
                  onChange={handleNewUserChange}
                  className="role-select"
                >
                  <option value="CONTRIBUTOR">👤 Contributor</option>
                  <option value="ADMIN">👨‍💼 Admin</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowAddUserModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  Add User
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;
