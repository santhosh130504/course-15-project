import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
//Route protection component that checks user authentication.
//  Redirects unauthenticated users to login while showing loading states.
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '18px',
        color: '#64748b'
      }}>
        Loading...
      </div>
    );
  }

  // Check if user is authenticated
  // If not, redirect to landing page
  if (!user) {
    // Clear any stale data from localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    // Redirect to landing page
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoute;
